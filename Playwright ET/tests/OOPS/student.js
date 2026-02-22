const sutdents = [  
                    {name:"Rahul",schore: 25},
                    {name:"Sameer",schore: 55},
                    {name:"sagar",schore: 65}
                ];

    const passedStudents = sutdents.filter(student => student.schore > 36); //returns new array
    console.log(passedStudents);
    
    upperCaseNames =     passedStudents.map(student => student.name.toUpperCase()); //returns new array
    console.log(upperCaseNames);

    //Total scrore of all passing students
passedStudents.reduce(a)