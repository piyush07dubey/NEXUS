const validator=require("validator");
const validate=(data)=>{
const mandatoryField=["firstname","email","password"];
const isAllowed=mandatoryField.every((k)=>Object.keys(data).includes(k))
if(!isAllowed){
    throw new Error("All fields are required")
}
if(!validator.isEmail(data.email)){
    throw new Error("Invalid email")
}
if(!validator.isStrongPassword(data.password)){
    throw new Error("Invalid password")
}
}
module.exports=validate
