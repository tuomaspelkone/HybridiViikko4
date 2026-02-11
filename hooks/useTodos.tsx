import { useReducer } from 'react';
import { Todo, TodoAction } from '../types/Todo';

const todoReducer = (state: Todo[], action: TodoAction) => {
    switch (action.type) {

        case 'ADD':
            return [...state, { id: Date.now(), text: action.payload, completed: false }];

        case 'DELETE':
            return state.filter((todo: Todo) => todo.id !== action.payload);

        case 'TOGGLE':
            return state.map((todo: Todo) =>
                todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
            );

        default:
            return state;
    }
};


export const useTodos = () => {
    const [todos, dispatch] = useReducer(todoReducer, []);

    const addTodo = (text: string) => {
        dispatch({ type: 'ADD', payload: text });
    }

    const deleteTodo = (id: number) => {
        dispatch({ type: 'DELETE', payload: id });
    }

    const toggleTodo = (id: number) => {
        dispatch({ type: 'TOGGLE', payload: id });
    }

    return { todos, addTodo, deleteTodo, toggleTodo };
};