import { getcarttotalprice } from "./Getcarttotalprice"

export const getqrcode = (setQrcode) => {
    const getqrapi = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${getcarttotalprice()}`
    setQrcode(getqrapi)
}