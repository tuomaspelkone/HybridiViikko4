import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Todo } from '../types/Todo'

interface RowProps {
  item: Todo
  deleteTodo: (id: number) => Promise<void>
  toggleTodo?: (id: number) => Promise<void>
}

export default function Row({ item, deleteTodo, toggleTodo }: RowProps) {
  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={() => toggleTodo && toggleTodo(item.id)} style={styles.textWrap}>
        <Text style={[styles.text, item.completed && styles.completed]}>{item.text}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => deleteTodo(item.id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 8,
    justifyContent: 'space-between',
  },
  textWrap: {
    flex: 1,
    marginHorizontal: 8,
  },
  text: {
    fontSize: 16,
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  button: {
    backgroundColor: 'red',
    padding: 6,
  },
  deleteText: {
    color: 'white',
  },
})



