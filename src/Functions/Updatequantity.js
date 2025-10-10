export const updatequantity = (count, setCount, operation, data, value) => {
    const token = localStorage.getItem("token")
    const usermail = localStorage.getItem("usermail") || ""
    const cartquantity = JSON.parse(localStorage.getItem("cartquantity")) || JSON.parse(localStorage.getItem(`${usermail}cartquantity`)) || {}
    if (operation === "inc") {
        if (cartquantity[data.name] >= 1) {
            cartquantity[data.name] = cartquantity[data.name] + 1
            if (token) {
                localStorage.setItem(`${usermail}cartquantity`, JSON.stringify(cartquantity))
                setCount(count + 1)
            }
            else
            {
                localStorage.setItem("cartquantity", JSON.stringify(cartquantity))
                setCount(count + 1)
            }
        }
        else {
            cartquantity[data.name] = 1
            if (token) {
                localStorage.setItem(`${usermail}cartquantity`, JSON.stringify(cartquantity))
                setCount(count + 1)
            }
            else
            {
                localStorage.setItem("cartquantity", JSON.stringify(cartquantity))
                setCount(count + 1)
            }
        }


    }
    else if (operation === "inp") {
        if (cartquantity[data.name] >= 1) {
            cartquantity[data.name] = value
            if (token) {
                localStorage.setItem(`${usermail}cartquantity`, JSON.stringify(cartquantity))
                setCount(count + 1)
            }
            else
            {
                localStorage.setItem("cartquantity", JSON.stringify(cartquantity))
                setCount(count + 1)
            }
        }
        else {
            cartquantity[data.name] = 1
            if (token) {
                localStorage.setItem(`${usermail}cartquantity`, JSON.stringify(cartquantity))
                setCount(count + 1)
            }
            else
            {
                localStorage.setItem("cartquantity", JSON.stringify(cartquantity))
                setCount(count + 1)
            }
        }

    }
    else if (operation === "dec") {
        if (cartquantity[data.name] > 1) {
            cartquantity[data.name] = cartquantity[data.name] - 1
            if (token) {
                localStorage.setItem(`${usermail}cartquantity`, JSON.stringify(cartquantity))
                setCount(count + 1)
            }
            else
            {
                localStorage.setItem("cartquantity", JSON.stringify(cartquantity))
                setCount(count + 1)
            }


        }
        else {
            cartquantity[data.name] = 1
            if (token) {
                localStorage.setItem(`${usermail}cartquantity`, JSON.stringify(cartquantity))
                setCount(count + 1)
            }
            else
            {
                localStorage.setItem("cartquantity", JSON.stringify(cartquantity))
                setCount(count + 1)
            }

        }

    }

};