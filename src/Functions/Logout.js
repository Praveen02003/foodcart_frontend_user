export const logout=(navigate)=>{
    localStorage.removeItem('token')
    localStorage.removeItem('usermail')
    localStorage.removeItem('username')
    navigate("/login")
}