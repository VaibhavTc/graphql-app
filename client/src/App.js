import logo from './logo.svg';
import './App.css';
import { useQuery } from '@apollo/client/react'; 
import { gql } from '@apollo/client';

const query = gql`
  query GetTodosWithUser{
    getTodos{
      id
      title
      completed
      user{
        name 
        email
        id
      }
    }
  }
`;

function App() {
  const { data,error, loading } = useQuery(query);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <div className="App">
      {JSON.stringify(data)}
    </div>
  );
}

export default App;
