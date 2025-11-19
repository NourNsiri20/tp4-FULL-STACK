import React, { createContext, useState, useEffect, useContext } from "react";

const UserContext = createContext();

function UserProvider({ children }) {
  const [users, setUser] = useState({
    name: "Alice",
    connected: true,
  });

  const toggleConnection = () => {
    setUser((prevUser) => ({
      ...prevUser,
      connected: !prevUser.connected,
    }));
  };
  return (
    <UserContext.Provider value={{ users, toggleConnection }}>
      {children}
    </UserContext.Provider>
  );
}
function UserProfile() {
  const { users, toggleConnection } = useContext(UserContext);

  return (
    <div>
      <h2>Profil Utilisateur</h2>
      <p>Nom: {users.name}</p>
      <p>Status: {users.connected ? "Connecté" : "Déconnecté"}</p>
      <button onClick={toggleConnection}>
        {users.connected ? "Se Déconnecter" : "Se Connecter"}
      </button>
    </div>
  );
}
function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setNotifications([ 'Bienvenue dans l\'application !', 'Nouveau message reçu', 'Mise à jour disponible', ]);
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) return <p>Chargement des notifications...</p>;

  return (
    <div>
      <h2>Notifications</h2>
      <ul>
        {notifications.map((notif, index) => (
          <li key={index}>{notif}</li>
        ))}
      </ul>
    </div>
  );
}
function NotificationCounter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      {/* TODO : afficher le compteur */}
      <p>Compteur : {count}</p>
      {/* TODO : bouton pour incrémenter */}
      <button onClick={() => setCount(count + 1)}>
        Ajouter une notification
      </button>
      {/* TODO : bouton pour réinitialiser */}
      <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
        Réinitialiser
      </button>
    </div>
  );
}

function App1() {
  return (
    <UserProvider>
      <div style={{ fontFamily: "Arial", padding: 20 }}>
        <h1>My app react</h1>
        <UserProfile />
        <Notifications />
        <NotificationCounter />
      </div>
    </UserProvider>
  );
}
export default App1;