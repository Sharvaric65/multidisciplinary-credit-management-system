app.post("/course-signup", async (req, res) => {
    const { password } = req.body;

    const passwordValidation = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    if (!passwordValidation.test(password)) {
        return res.status(400).send('Password does not meet the security requirements.');
    }

    try {
        const existingCollege = await College.findOne({ collegeID: req.body.collegeID });

        if (existingCollege) {
            if (
                existingCollege.collegeName === req.body.collegeName &&
                existingCollege.password === req.body.password
            ) {
                return res.redirect('/course-login');
            }

            return res.status(400).send('College ID already exists with different details.');
        }

        const newCollege = new College({
            collegeID: req.body.collegeID,
            collegeName: req.body.collegeName,
            password: req.body.password
        });

        await newCollege.save();
        res.redirect('/course-login');

    } catch (err) {
        console.error('Error during course signup:', err.message);
        res.status(400).send('Error during signup: ' + err.message);
    }
});