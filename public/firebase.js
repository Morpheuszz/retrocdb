// firebase.js — backend da Retrospectiva do Internato
// Usado tanto pela página da TV quanto pela do celular.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getDatabase, ref, set, update, remove, get, onValue, onDisconnect, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// 1) Cole aqui o firebaseConfig do seu projeto (Configurações do projeto → Seus apps → Web)
const firebaseConfig = {
  apiKey: "AIzaSyB00C5HtkJzsbeMdXkevOpnMfdfXW9SBqM",
  authDomain: "retrocdb.firebaseapp.com",
  databaseURL: "https://retrocdb-default-rtdb.firebaseio.com",
  projectId: "retrocdb",
  storageBucket: "retrocdb.firebasestorage.app",
  messagingSenderId: "163335873185",
  appId: "1:163335873185:web:a02e38d439a902bda886e0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

let uid = null;

// ---------- Conexão (todo mundo) ----------

// Faz login anônimo e devolve o uid deste aparelho.
// O uid fica salvo no navegador: recarregar a página mantém a mesma pessoa.
export function conectar() {
  return new Promise((resolve, reject) => {
    onAuthStateChanged(auth, (user) => {
      if (user) { uid = user.uid; resolve(uid); }
    });
    signInAnonymously(auth).catch(reject);
  });
}

export const meuId = () => uid;

// Escuta a tela atual. Formato: { tela, id, aberto, revelado, dados? }
export function ouvirEstado(cb) {
  return onValue(ref(db, "estado"), (s) => cb(s.val() || { tela: "espera" }));
}

// ---------- Celular (jogador) ----------

// Entra na festa com um nome e marca online/offline automaticamente.
export async function entrar(nome) {
  const r = ref(db, `jogadores/${uid}`);
  await set(r, { nome: nome.trim().slice(0, 30), online: true, entrouEm: serverTimestamp() });
  onDisconnect(ref(db, `jogadores/${uid}/online`)).set(false);
}

// Escuta o próprio cadastro: se a TV zerar a festa, o celular percebe e entra de novo.
export function ouvirMeuCadastro(cb) {
  return onValue(ref(db, `jogadores/${uid}`), (s) => cb(s.val()));
}

// Escuta a própria resposta de uma atividade (é o banco que diz se você já votou, não o celular)
export function ouvirMinhaResposta(atividadeId, cb) {
  return onValue(ref(db, `respostas/${atividadeId}/${uid}`), (s) => cb(s.val()));
}

// Responde a atividade aberta (votação, quiz…). Só funciona enquanto a TV deixar aberta.
// Mandar de novo troca a resposta.
export function responder(atividadeId, valor) {
  return set(ref(db, `respostas/${atividadeId}/${uid}`), String(valor).slice(0, 500));
}

// Marca ou desmarca uma casa da cartela de bingo.
export function marcarBingo(casa, marcado) {
  return set(ref(db, `bingo/${uid}/${casa}`), marcado ? true : null);
}

// ---------- TV (host) ----------

// A TV vira a dona da festa. O primeiro aparelho a chamar isso fica como host;
// depois disso ninguém mais consegue mudar a tela.
export async function virarHost() {
  const r = ref(db, "config/host");
  const atual = (await get(r)).val();
  if (atual && atual !== uid) throw new Error("Já existe outra TV controlando a festa.");
  if (!atual) await set(r, uid);
  return true;
}

// Troca a tela de todo mundo. Ex.: mudarTela({ tela: "votacao", id: "premio-atrasado", aberto: true })
export function mudarTela(estado) {
  return set(ref(db, "estado"), { revelado: false, aberto: false, ...estado, em: serverTimestamp() });
}

// Fecha/abre respostas ou revela o resultado sem trocar de tela.
export function ajustarTela(patch) {
  return update(ref(db, "estado"), patch);
}

// Lista de jogadores: { uid: { nome, online } }
export function ouvirJogadores(cb) {
  return onValue(ref(db, "jogadores"), (s) => cb(s.val() || {}));
}

// Respostas de uma atividade, já contadas: { porPessoa: {uid: valor}, contagem: {valor: n}, total }
export function ouvirRespostas(atividadeId, cb) {
  return onValue(ref(db, `respostas/${atividadeId}`), (s) => {
    const porPessoa = s.val() || {};
    const contagem = {};
    for (const v of Object.values(porPessoa)) contagem[v] = (contagem[v] || 0) + 1;
    cb({ porPessoa, contagem, total: Object.keys(porPessoa).length });
  });
}

// Cartelas de bingo de todo mundo: { uid: { casa: true } }
export function ouvirBingo(cb) {
  return onValue(ref(db, "bingo"), (s) => cb(s.val() || {}));
}

// Lê as respostas de uma atividade uma vez só: { uid: valor }
export async function lerRespostas(atividadeId) {
  return (await get(ref(db, `respostas/${atividadeId}`))).val() || {};
}

export function limparRespostas(atividadeId) {
  return remove(ref(db, `respostas/${atividadeId}`));
}

// Zera tudo para um novo ensaio (mantém a TV como host).
export async function zerarFesta() {
  await Promise.all(["estado", "jogadores", "respostas", "bingo"].map((p) => remove(ref(db, p))));
}
