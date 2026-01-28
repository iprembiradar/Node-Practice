import fs from "fs";


fs.writeFile('prem.js', 'hello\n', (err)=>{
    if(err){
       return console.log(err)
    }
        console.log("data written sucessfully")
    
})

fs.appendFile('prem.js' ,'Prem\n', (err)=>{
    if(err){
       return console.log(err)
    }
        console.log("data written sucessfully")
    
})
fs.appendFile('prem.js', 'How Are\n', (err)=>{
    if(err){
       return console.log(err)
    }
        console.log("data written sucessfully")
    
})

fs.appendFile('prem.js', 'You\n', (err)=>{
    if(err){
       return console.log(err)
    }
        console.log("data written sucessfully")
    
})