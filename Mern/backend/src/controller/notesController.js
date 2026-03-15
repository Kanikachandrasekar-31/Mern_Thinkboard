import Note from"../models/Note.js";

export async function getAllNotes(req,res){
try{
    const notes=await Note.find().sort({createdAt:-1});
    res.status(200).json(notes);
}catch(error){
    console.error("Error is getAllNotes controller",error);
    res.status(500).json({message:"Internal Server Error"});
}
}
export async function getNoteById(req,res){
    try{
        const note = await Note.findById(req.params.id);
        if(!note) return res.status(200).json({message:"Note Not Found"});
        res.status(200).json(note);
       
    }catch(error){
        console.error("Error fetched note by ID",error);
        res.status(500).json({message:"Internal Server Error"});
    }

 };

export async function createNote(req,res){
    try{
        const {title,content} = req.body;
        const newNote=new Note({ title,content});
        const savedNote=await newNote.save();
        res.status(201).json({savedNote});

    }catch(error){
        console.error("Error is createdNotes controller",error);
        res.status(500).json({message:"Internal Server Error"});
    }

};
export async function updateNote(req,res){
   try{
    const {id} = req.params;
        const {title,content} = req.body;
        const updatedNote=await Note.findByIdAndUpdate(id,{title,content},{new:true});
        if(!updatedNote){
            return res.status(400).json({message:"Note not found"});
        }
        res.status(200).json({updatedNote});
    }catch(error){
        console.error("Error is updatedNotes controller",error);
        res.status(500).json({message:"Internal Server Error"});
    }      
};
export async function deleteNote(req,res){
try{
    const {id} = req.params;
        const deletedNote=await Note.findByIdAndDelete(id);
        if(!deletedNote){
            return res.status(400).json({message:"Note not found"});
        }
        res.status(200).json({deletedNote});
    }catch(error){
        console.error("Error is deletedNotes controller",error);
        res.status(500).json({message:"Internal Server Error"});
    } 
};     
    