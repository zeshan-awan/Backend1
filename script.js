//Open vs code create a file named script.js and in terminal write/// npm init -y /// this 
//will create package.json 

const fs= require('fs');
// To create a File we use fs.writerFile

// fs.writeFile('hye.txt','I am zeshan',function(err){
//     if(err) console.error(err);
//     else console.log('Done');
// })
//....................................................
// To append data in file we use fs.appendFile

// fs.appendFile('hye.txt','I am developr',function(err){
//     if(err) console.error(err);
//     else console.log('Done again');
// })
//......................................................

// To rename File we use fs.rename

// fs.rename('hye.txt','hello.txt',function(err){
//     if(err) console.error(err)
//         else console.log('Done');
// })
//........................................................

// To delete File we use fs.unlink()

// fs.unlink('hello.txt',function(err){
//     if(err) console.error(err)
//         else console.log('delted file');
// })

//To make a copy of file we use fs.copyFile()

// fs.copyFile('hye.txt','./copy/copy.txt',function(err){
//     if(err) console.error(err)
//         else console.log('Done');
// })
//.......................................................

//To delete folder which in not empty 

// fs.rm('copy',{recursive:true},function(err){
//     if(err) console.error(err)
//         else console.log('Done');
//     })
//........................................................
 
//To run the server
// const http= require('http');

// const server= http.createServer(function(req,res){
//     res.end('Hello i am zeshan')
// })
// server.listen(3000)