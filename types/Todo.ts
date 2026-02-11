export type Todo = {
    id: number
    text: string
    completed: boolean
}

export type TodoAction =
    | { type: 'ADD'; payload: string }
    | { type: 'DELETE'; payload: number }
    | { type: 'TOGGLE'; payload: number }