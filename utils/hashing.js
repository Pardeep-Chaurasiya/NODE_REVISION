import bcrypt from "bcryptjs";


export const doHash = (value,saltValue)=>{
    const result = bcrypt.hash(value,saltValue)
    return result
}

export const verifyHash = (password,hashedPassword)=>{
    const result = bcrypt.compare(password,hashedPassword)

    return result
}