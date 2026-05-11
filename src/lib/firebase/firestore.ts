import {
    collection,
    doc,
    addDoc,
    updateDoc,
    deleteDoc,
    getDoc,
    getDocs,
    query,
    where,
    orderBy,
    Timestamp,
    serverTimestamp,
    setDoc
} from 'firebase/firestore';
import { db } from './config';
import { Task, TaskFormData } from '@/types/task';
import { User } from '@/types/user';

// User operations
export async function createUserDocument(user: Partial<User>) {
    try {
        const userRef = doc(db, 'users', user.uid!);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            // Use setDoc with merge to create or update
            await setDoc(userRef, {
                uid: user.uid,
                name: user.name || '',
                email: user.email || '',
                photoURL: user.photoURL || '',
                createdAt: serverTimestamp(),
                theme: {
                    primary: '#6366f1',
                    secondary: '#f1f5f9',
                    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    darkMode: false,
                    fontSize: 'medium',
                },
            }, { merge: true });
        }

        return userRef;
    } catch (error) {
        console.error('Error creating user document:', error);
        throw error;
    }
}

export async function getUserDocument(uid: string): Promise<User | null> {
    try {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
            const data = userSnap.data();
            return {
                uid: data.uid,
                name: data.name,
                email: data.email,
                photoURL: data.photoURL,
                createdAt: data.createdAt?.toDate() || new Date(),
                theme: data.theme || {
                    primary: '#6366f1',
                    secondary: '#f1f5f9',
                    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    darkMode: false,
                },
            };
        }
        return null;
    } catch (error) {
        console.error('Error getting user document:', error);
        return null;
    }
}

// Task operations
export async function createTask(userId: string, taskData: TaskFormData): Promise<string> {
    try {
        const tasksRef = collection(db, 'tasks');
        const docRef = await addDoc(tasksRef, {
            ...taskData,
            userId,
            completedDates: [],
            skippedDates: [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating task:', error);
        throw error;
    }
}

export async function updateTask(taskId: string, taskData: Partial<Task>) {
    try {
        const taskRef = doc(db, 'tasks', taskId);
        await updateDoc(taskRef, {
            ...taskData,
            updatedAt: serverTimestamp(),
        });
    } catch (error) {
        console.error('Error updating task:', error);
        throw error;
    }
}

export async function deleteTask(taskId: string) {
    try {
        const taskRef = doc(db, 'tasks', taskId);
        await deleteDoc(taskRef);
    } catch (error) {
        console.error('Error deleting task:', error);
        throw error;
    }
}

export async function getUserTasks(userId: string): Promise<Task[]> {
    try {
        const tasksRef = collection(db, 'tasks');
        const q = query(
            tasksRef,
            where('userId', '==', userId),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                userId: data.userId,
                title: data.title,
                description: data.description || '',
                category: data.category,
                repeatType: data.repeatType,
                startTime: data.startTime,
                endTime: data.endTime,
                priority: data.priority,
                color: data.color,
                gradient: data.gradient,
                completedDates: data.completedDates || [],
                skippedDates: data.skippedDates || [],
                createdAt: data.createdAt?.toDate() || new Date(),
                updatedAt: data.updatedAt?.toDate() || new Date(),
                order: data.order,
            } as Task;
        });
    } catch (error) {
        console.error('Error getting user tasks:', error);
        return [];
    }
}

export async function completeTask(taskId: string, date: string) {
    try {
        const taskRef = doc(db, 'tasks', taskId);
        const taskSnap = await getDoc(taskRef);

        if (!taskSnap.exists()) {
            throw new Error('Task not found');
        }

        const task = taskSnap.data();
        const completedDates = [...(task.completedDates || []), date];
        const skippedDates = (task.skippedDates || []).filter((d: string) => d !== date);

        await updateDoc(taskRef, {
            completedDates,
            skippedDates,
            updatedAt: serverTimestamp(),
        });
    } catch (error) {
        console.error('Error completing task:', error);
        throw error;
    }
}

export async function skipTask(taskId: string, date: string) {
    try {
        const taskRef = doc(db, 'tasks', taskId);
        const taskSnap = await getDoc(taskRef);

        if (!taskSnap.exists()) {
            throw new Error('Task not found');
        }

        const task = taskSnap.data();
        const skippedDates = [...(task.skippedDates || []), date];
        const completedDates = (task.completedDates || []).filter((d: string) => d !== date);

        await updateDoc(taskRef, {
            skippedDates,
            completedDates,
            updatedAt: serverTimestamp(),
        });
    } catch (error) {
        console.error('Error skipping task:', error);
        throw error;
    }
}

export async function updateUserTheme(uid: string, theme: User['theme']) {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
            theme,
        });
    } catch (error) {
        console.error('Error updating user theme:', error);
        throw error;
    }
}