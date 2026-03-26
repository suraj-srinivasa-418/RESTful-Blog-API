import { getAllUsers, getUserById, updateCurrentUser, deleteCurrentUser, getUserPosts, patchUserRole } from "../services/userService.js";

export async function getAllUsersHandler(req, res){
    const users = await getAllUsers();
    res.status(200).json(users);
}

export async function getMeHandler(req, res){
    const user = await getUserById(req.user.id);
    res.status(200).json(user);
}

export async function updateMeHandler(req, res){
    const { email, password } = req.body;
    const data = {};
    if(email !== undefined) data.email = email;
    if(password !== undefined) data.password = password;
    const updated = await updateCurrentUser(req.user.id, data);
    res.status(200).json(updated);
}

export async function deleteMeHandler(req, res){
    await deleteCurrentUser(req.user.id);
    res.status(204).send();
}

export async function getMyPostsHandler(req, res){
    const posts = await getUserPosts(req.user.id);
    res.status(200).json(posts);
}

export async function patchUserRoleHandler(req, res){
    const id = parseInt(req.params.id);
    const { role } = req.body;
    const updated = await patchUserRole(id, role);
    res.status(200).json(updated);
}
