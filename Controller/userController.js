import * as z from 'zod';
export const createUser = (req, res) => {
    try{
         const UserSchema = z.object({
            username: z.string(),
            email : z.string().email(),
            contact : z.string(),
            password: z.string().min[8],
            bio : z.string().max[200].optional(),
    });


    //get the data from the client
    const userData = req.body;


    //validate the data
    const user = UserSchema.parse(userData);

    //store the validated data inside database
    


}
catch(error){
    const response = {
    "message": error,
}
// sending the response back to the client
res.json(response);
}
}