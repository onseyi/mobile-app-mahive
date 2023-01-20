import React from 'react'
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import Home from '../screens/Home';
import SearchItem from '../screens/SearchItem';
import Events from '../screens/Events';
import EventList from '../screens/EventList';
import VenueList from '../screens/VenueList';
import ArtistList from '../screens/ArtistList';
import EventDetails from '../screens/EventDetails';
import VenueDetails from '../screens/VenueDetails';
import ArtistDetails from '../screens/ArtistDetails';
import RecentEventList from '../screens/RecentEventList';
import MonthEventList from '../screens/MonthEventList';
import Panel from '../screens/Panel';
import MyTickets from '../screens/MyTickets';
import Ticket from '../screens/Ticket';
import TicketType from '../screens/TicketType';
import Bookmark from '../screens/Bookmark';
import MyInvite from '../screens/MyInvite';
import ManageEvent from '../screens/ManageEvent';
import Invitation from '../screens/Invitation';
import ChatBox from '../screens/ChatBox';
import AppTabs from '../navigation/AppTabs';
import Cart from '../screens/Cart';
import Confirmation from '../screens/Confirmation';
import TicketList from '../screens/TicketList';
import ReadMore from '../screens/ReadMore';
import Settings from '../screens/Settings';
import ChangePassword from '../screens/ChangePassword';
import Following from '../screens/Following';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
        screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS
        }}
        initialRouteName={'Home'}      
    >

        {/* Panel */}
        <Stack.Screen name="Panel" component={Panel} /> 

        {/* MyTickets */}
        <Stack.Screen name="MyTickets" component={MyTickets} /> 

        {/* MyTickets */}
        <Stack.Screen name="Ticket" component={Ticket} /> 
        
        {/* Bookmark */}
        <Stack.Screen name="Bookmark" component={Bookmark} />

        {/* Settings */}
        <Stack.Screen name="Settings" component={Settings} />

        {/* Bookmark */}
        <Stack.Screen name="ChangePassword" component={ChangePassword} />

        {/* MyInvite */}
        <Stack.Screen name="MyInvite" component={MyInvite} />

        {/* ManageEvent */}
        <Stack.Screen name="ManageEvent" component={ManageEvent} />   

        {/* Invitation */}
        <Stack.Screen name="Invitation" component={Invitation} />  

        {/* Home */}
        <Stack.Screen name="Home" component={AppTabs} />

        {/* Events */}
        <Stack.Screen name="Events" component={Events} />   

        {/* EventList */}
        <Stack.Screen name="EventList" component={EventList} /> 

        {/* VenueList */}
        <Stack.Screen name="VenueList" component={VenueList} /> 

        {/* ArtistList */}
        <Stack.Screen name="ArtistList" component={ArtistList} /> 

        {/* RecentEventList */}
        <Stack.Screen name="RecentEventList" component={RecentEventList} /> 

        {/* MonthEventList */}
        <Stack.Screen  name="MonthEventList" component={MonthEventList} /> 

        {/* EventDetails */}
        <Stack.Screen name="EventDetails" options={{gestureEnabled: false}} component={EventDetails} /> 
        
        {/* ReadMore */}
        <Stack.Screen name="ReadMore" component={ReadMore} /> 
          
        {/* TicketType */}
        <Stack.Screen name="TicketType" component={TicketType} /> 

        {/* Cart */}
        <Stack.Screen name="Cart" component={Cart} /> 

        {/* Confirmation */}
        <Stack.Screen name="Confirmation" component={Confirmation} />
            
        {/* VenueDetails */}
        <Stack.Screen name="VenueDetails" component={VenueDetails} />      

        {/* ArtistDetails */}
        <Stack.Screen name="ArtistDetails" component={ArtistDetails} />      

        {/* ChatBox */}
        <Stack.Screen name="ChatBox" component={ChatBox} /> 

        {/* TicketList */}
        <Stack.Screen name="TicketList" component={TicketList} /> 

        {/* SearchItem */}
        <Stack.Screen name="SearchItem" options={{gestureEnabled: false}} component={SearchItem} /> 

        {/* TicketList */}
        <Stack.Screen name="Following" component={Following} /> 

    </Stack.Navigator>
  )
}

export default AppNavigator