import User from "../model/userModel.js";

export const create = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User already exist." });
    }

    const savedData = await newUser.save();
    // res.status(200).json(savedData);
 res.status(200).json({ message: "User created successfully." });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const userData = await User.find();   // FIXED TYPO HERE

    if (!userData || userData.length === 0) {
      return res.status(404).json({ message: "User data not found" });
    }

    res.status(200).json(userData);

  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const getUserById = async(req, res)=>{
    try{
        const id = req.params.id;
        const userExist = await User.findById(id);
        if(!userExist){
              return res.status(404).json({ message: "User not found" });
        }
          res.status(200).json(userExist);
    }catch(error){
        res.status(500).json({errorMessage: error.message});
    }
}

export const update = async (req, res) => {
  try {
    const id = req.params.id;

    const userExist = await User.findById(id);
    if (!userExist) {
      return res.status(404).json({ message: "User not found" });
    }

    const updateData = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "User updated successfully",
      user: updateData
    });

  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const deleteUser = async (id)=>{
  if (!window.confirm("Are you sure you want to delete this user?")) {
    return;
  }

    try{
        const res = await axios.delete(
      `http://localhost:8000/api/user/${id}`
    );
    toast.success(res.data.message);

    // remove deleted user from UI
    setUsers(users.filter(user => user._id !== id));

  } catch (error) {
    console.log(error);
    toast.error("Failed to delete user");
  }
};