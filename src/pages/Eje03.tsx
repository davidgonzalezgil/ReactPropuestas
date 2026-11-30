const Admin = () => <p>Soy el panel del admin</p>
const Invitado = () => <p>Soy el panel del admin</p>

export default function Eje03 () {
    const isAdmin = true
    return isAdmin === true ? <Admin /> : <Invitado />
}