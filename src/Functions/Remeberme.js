export const rememberme = (loginmail, count, setCount) => {
    const mail=localStorage.getItem("remembermail")
    if (mail) {
        localStorage.removeItem("remembermail")
        setCount(count+1)
    }
    else
    {
        localStorage.setItem("remembermail", loginmail)
        setCount(count+1)
    }
    

}