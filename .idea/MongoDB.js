const User = require('./models/User');


const users = await User.find();


const user = await User.findOne({ email: 'test@example.com' });


const newUser = await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
});
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
