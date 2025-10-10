export const restrictuserlogin = (navigate) => {
    const token = localStorage.getItem("token")
    if (token) {
        navigate('/')
    }
}

export const restrictuser = (navigate) => {
    const token = localStorage.getItem("token")
    if (!token) {
        navigate('/login')
    }
}