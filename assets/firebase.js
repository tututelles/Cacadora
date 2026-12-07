import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAT4WpIkNNnO-JyKUx8WVE9DowXAmDf_tY",
  authDomain: "cacadora-17455.firebaseapp.com",
  projectId: "cacadora-17455",
  storageBucket: "cacadora-17455.firebasestorage.app",
  appId: "1:499180641034:web:c93529716d6b81dff5b8f3",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const DEPARTMENTS = [
  { id: "financeiro", name: "Financeiro", desc: "Orçamento, contas e relatórios" },
  { id: "produtos", name: "Produtos", desc: "Vendas e relacionamento" },
  { id: "esportes", name: "Esportes", desc: "Organização das modalidades e competições" },
  { id: "mkt", name: "Marketing", desc: "Marca e comunicação" },
  { id: "bateria", name: "Bateria", desc: "Processos e logística" },
  { id: "eventos", name: "Eventos", desc: "Elaboração dos eventos da CDR" }
];
export const ROLE_LABEL = { presidente:"Presidente", vice:"Vice-presidente", diretor:"Diretor", gerente:"Gerente", colaborador:"Colaborador", pending:"Pendente" };
export const isLeader = p => ["presidente","vice"].includes(p.role);
export const canManage = p => isLeader(p) || p.role === "diretor";
export const deptName = id => (DEPARTMENTS.find(d => d.id === id) || {}).name || "—";

// Protege a pagina: exige login e perfil ativo. Retorna o perfil.
export function guard({ manage = false } = {}) {
  return new Promise(resolve => {
    onAuthStateChanged(auth, async user => {
      if (!user) return location.replace("login.html");
      const snap = await getDoc(doc(db, "users", user.uid));
      if (!snap.exists()) return location.replace("login.html");
      const p = { uid: user.uid, ...snap.data() };
      if (p.status !== "active") return location.replace("aguardando.html");
      if (manage && !canManage(p)) return location.replace("dashboard.html");
      resolve(p);
    });
  });
}
export const logout = () => signOut(auth).then(() => location.replace("login.html"));

export function navbar(p) {
  const el = document.getElementById("nav");
  el.innerHTML = `<div class="l"><b>Empresa</b><a href="dashboard.html">Diretorias</a>${canManage(p) ? '<a href="equipe.html">Equipe</a>' : ""}</div>
  <div class="row"><span style="color:var(--mut);font-size:13px">${p.name} · ${ROLE_LABEL[p.role]}</span><button class="ghost sm" id="out">Sair</button></div>`;
  document.getElementById("out").onclick = logout;
}
