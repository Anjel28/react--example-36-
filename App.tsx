import React from 'react';
//import ChatComponent from './components/ChatComponent';
//import Counter from './components/Counter';
//import Userprofile from './components/Userprofile';
//import DropdownMenu from './components/Dropdownmenu';
//import Anjel from './components/Anjel';
//import Dairy from './components/Dairy';
//import Rims from './components/Rims';
//import ProductDetails from './components/ProductDetails'
//import  Cart from './components/Cart';
//import Dashboard from './components/Dashboard';
//import CafeSpecial from './components/CafeSpecial';
//import UserDashboard from './components/UserDashboard';
//import Searchbar from './components/Searchbar';
//import LoginForm from './components/LoginForm';
//import ChatBox from './components/ChatBox';
//import VideoPlayer from './components/VideoPlayer';
//import RenderCounter from './components/RenderCounter';
//import ThemeProvider from './components/ThemeProvider';
//import   Header  from './components/Header';
//import { ThemeContext, Theme } from './components/ThemeContexts';
//import DashBoards from './components/DashBoards';
//import MeterDisplay from './components/MeterDisplay';
//import MeterControl from './components/MeterControl';
//import MeterProvider from './components/MeterContext';
import { HouseSelector } from './components/HouseSelector';
import { HouseDetails }  from './components/HouseDetails';
import HouseProvider from './components/HouseContext';

const App:React.FC=()=>{
 // const [theme, setTheme] = useState<Theme>('light');
  return(
    <>
    <HouseProvider>
    <HouseSelector />
    <HouseDetails />
  </HouseProvider>
    {/*<MeterProvider>
     <div>
      <h1>House Meter</h1>
      <MeterControl />
      <MeterDisplay/>
     </div>
    </MeterProvider>*/}
    {/* <ThemeContext.Provider value={theme}>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
      <DashBoards />
    </ThemeContext.Provider>*/}
   {/* <ThemeProvider>
      <Header />
    </ThemeProvider>*/}
    {/*<RenderCounter/>*/}
    {/*<VideoPlayer />*/}
   {/* <ChatBox/>*/}
    {/*<LoginForm />*/}
    {/*<Searchbar />*/}
    {/*<ChatComponent />*/}
   {/* <UserDashboard/>*/}
    {/*<CafeSpecial/>*/}
    {/*<Dashboard/>*/}
    {/*<Cart Name="Laptop" Price={999.99} /> */}

{/*<ProductDetails />*/}
    {/*<Rims />*/}
   {/* <Dairy />*/}
   {/* <Anjel />*/}
    {/*<DropdownMenu/>*/}
    {/*<Userprofile />*/}
   {/* <Counter /> */}
    </>
  )
}

export default App;