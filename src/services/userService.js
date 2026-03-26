import { findUsers, findUserById, updateUser, deleteUser, findPostsByUserId, updateUserRole } from '../repositories/userRepo.js';

export async function getAllUsers(){
    return findUsers();
}

export async function getUserById(id){
    const user = await findUserById(id);
    if(!user){
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }
    return user;
}

export async function updateCurrentUser(id, data){
    // If password is being updated, hash it
    if(data.password){
        const bcrypt = await import('bcrypt');
        data.password = await bcrypt.hash(data.password, 10);
    }
    const updated = await updateUser(id, data);
    if(!updated){
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }
    return updated;
}

export async function deleteCurrentUser(id){
    const deleted = await deleteUser(id);
    if(!deleted){
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }
}

export async function getUserPosts(userId){
    // Verify user exists first
    await getUserById(userId);
    return findPostsByUserId(userId);
}

export async function patchUserRole(id, role){
    const updated = await updateUserRole(id, role);
    if(!updated){
        const error = new Error('User not found');
        error.status = 404;
        throw error;
    }
    return updated;
}
