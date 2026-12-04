import { API_URL } from '../config'

export async function requestJson<T>(
    path: string,
    options: RequestInit = {},
): Promise<T> {
    const response = await fetch(`${API_URL}${path}`, options);

    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
        const errorMessage =
            typeof data === 'object' &&
            data !== null &&
            'error' in data &&
            typeof data.error === 'string'
                ? data.error
                : `La solicitud fallo (${response.status}).`;

        throw new Error(errorMessage);
    }

    if (data === null) {
        throw new Error('El servidor devolvió una respuesta inválida.');
    }

    return data as T;
}
