import { Outlet, Link } from 'react-router-dom';
import Layout from './Layout';

function App() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}

export default App;