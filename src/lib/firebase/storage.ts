import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { app } from './config';

const storage = getStorage(app);

export async function uploadProfileImage(userId: string, file: File): Promise<string> {
    const storageRef = ref(storage, `profiles/${userId}/${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
}

export async function deleteProfileImage(userId: string, fileName: string): Promise<void> {
    const storageRef = ref(storage, `profiles/${userId}/${fileName}`);
    await deleteObject(storageRef);
}

export async function uploadTaskAttachment(taskId: string, file: File): Promise<string> {
    const storageRef = ref(storage, `tasks/${taskId}/${file.name}`);
    const snapshot = await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(snapshot.ref);
    return downloadURL;
}