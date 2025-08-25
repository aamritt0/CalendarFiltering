import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  //State for the keyword the user types
  const [keyword, setKeyword] = useState('');

  //State for the list of events (fake data for now)
  const [events] = useState([
    { id: '1', summary: 'Math class' },
    { id: '2', summary: 'Soccer practice' },
    { id: '3', summary: 'Biology exam' },
    { id: '4', summary: 'History lecture' },
    { id: '5', summary: 'Piano lesson' },
  ]);

  //Filter the events based on the keyword
  const filtered = events.filter(e =>
    e.summary.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/*Label for input */}
      <Text style={styles.label}>Type a keyword to filter events:</Text>

      {/*Text input for the keyword */}
      <TextInput
        style={styles.input}
        value={keyword}
        onChangeText={setKeyword}
        placeholder="Type here..."
        placeholderTextColor="gray"
      />

      {/*List of filtered events */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Text style={styles.eventText}>{item.summary}</Text>
        )}
      />
    </View>
  );
}

//Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: 'black',
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    color: 'white',
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 8,
    marginBottom: 20,
    color: 'white',
    backgroundColor: 'black',
  },
  eventText: {
    fontSize: 18,
    marginBottom: 10,
    color: 'white',
  },
});
