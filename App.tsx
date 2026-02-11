import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View, TouchableOpacity, Text } from 'react-native';
import Row from './components/Row';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTodos } from './hooks/useTodos';


export default function App() {
const {todos, addTodo, deleteTodo, toggleTodo} = useTodos()
const [newTask, setnewTask] = useState('')

  return (
    <View style={styles.container}>
    <SafeAreaView>
      <Text style={styles.header}>Todo list</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder='Enter task'
          value={newTask}
          onChangeText={setnewTask}
          onSubmitEditing={() => {
            addTodo(newTask);
            setnewTask('');
          }}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addButton} onPress={() => {
          addTodo(newTask);
          setnewTask('');
        }}>
          <Text style={styles.addButtonText}>Save</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => <Row item={item} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />}
        style={styles.list}
      />
      <StatusBar style="auto" />
      </SafeAreaView>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch',
    justifyContent: 'flex-start',
    padding: 12,
  }, 
  list: {
    backgroundColor: '#fff',
    width: '100%',
  }
  ,
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    paddingHorizontal: 8,
    borderRadius: 4,
    backgroundColor: '#fff'
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 4,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  row:{
    flexDirection: 'row',
    alignItems: 'center',
    margin: 8,
    justifyContent: 'space-between'
  },
  textWrap:{
    flex: 1,
    marginHorizontal: 8,
  },
  text:{
    fontSize: 16,
  },
  completed:{
    textDecorationLine: 'line-through',
    color: '#888',
  },
  button:{
    backgroundColor:'red',
    padding: 6,
  }, 
  deleteText:{
    color: 'white',
  },
  header:{
    fontSize: 24,
    alignItems: 'center',
    textAlign: 'center',
    paddingBottom: 16
  }
});

