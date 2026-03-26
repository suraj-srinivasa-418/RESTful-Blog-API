import prisma from '../config/db.js';

export async function createUser(data){
    try{
    const newUser = await prisma.user.create({
        data, 
        omit: {password: true } 
    });
    return newUser;
    }catch(error){
        if(error.code === 'P2002'){
        const err = new Error('Email has already been used');
        err.status = 409;
        throw err;
    }
    throw error;
}
}

export async function findUserByEmail(email){
    return prisma.user.findUnique({where: { email } });
}

export async function findUserById(id){
    return prisma.user.findUnique({ where: { id }, omit: { password: true } });
}

export async function findUsers(){
    return prisma.user.findMany({ omit: { password: true } });
}

export async function updateUser(id, data){
    try {
        const updated = await prisma.user.update({
            where: { id },
            data,
            omit: { password: true },
        });
        return updated;
    } catch(error){
        if(error.code === 'P2025') return null;
        if(error.code === 'P2002'){
            const err = new Error('Email has already been used');
            err.status = 409;
            throw err;
        }
        throw error;
    }
}

export async function deleteUser(id){
    try {
        const deleted = await prisma.user.delete({ where: { id } });
        return deleted;
    } catch(error){
        if(error.code === 'P2025') return null;
        throw error;
    }
}

export async function findPostsByUserId(userId){
    return prisma.post.findMany({ where: { authorId: userId } });
}

export async function updateUserRole(id, role){
    try {
        const updated = await prisma.user.update({
            where: { id },
            data: { role },
            omit: { password: true },
        });
        return updated;
    } catch(error){
        if(error.code === 'P2025') return null;
        throw error;
    }
}
