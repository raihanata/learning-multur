import express from 'express'
import { log } from 'node:console'
import cors from 'cors';
import multer from 'multer'
import mongoose from 'mongoose'
const app = express()
import path from "path";
import { fileURLToPath } from "url";


app.use(cors('*'))
app.get('/',(req,res)=>{
    res.send('hello hai')
    
})


var storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './uploads')
    },
    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }
})
var upload = multer({ storage: storage })
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));
app.use('/uploads', express.static('uploads'));

app.post('/profile-upload-single', upload.single('profile-file'), function (req, res, next) {
  // req.file is the `profile-file` file
  // req.body will hold the text fields, if there were any
  console.log(JSON.stringify(req.file), 'thei')
  console.log("body:", req.body);
console.log("file:", req.file);
  var response = '<a href="/">Home</a><br>'
  response += "Files uploaded successfully.<br>"
  response += `<img src="${req.file.filename}" /><br>`
  return res.send(response)
})
mongoose.connect('mongodb+srv://taraihana:taraihana@cluster0.dwzxthe.mongodb.net/testapload?retryWrites=true&w=majority&appName=Cluster0').then(()=>{
app.listen(8000,()=>{

    console.log("server is running at 8000");
    
})
})


