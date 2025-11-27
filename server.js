const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost/todoApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})

.then(() => console.log('Connecté à la base de données MongoDB'))
.catch(err => console.log('Erreur de connexion à MongoDB:', err));

// Import du modèle
const Task = require('./models/task');

// Route GET : récupérer toutes les tâches
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.send(tasks);
});

// Route POST : ajouter une tâche
app.post('/tasks', async (req, res) => {
    const newTask = new Task({
        title: req.body.title,
        completed: false
    });
    await newTask.save();
    res.send(newTask);
});

// Route DELETE : supprimer une tâche
app.delete('/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.send({ message: "Tâche supprimée" });
});

app.listen(5000, () => {
    console.log("Serveur backend en cours d'exécution sur le port 5000");
});
