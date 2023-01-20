import React from 'react'
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import Home from '../screens/Home';
import SearchItem from '../screens/SearchItem';
import Events from '../screens/Events';
import Login from '../screens/Login';
import Register from '../screens/Register';
import Password from '../screens/Password';
import EventList from '../screens/EventList';
import VenueList from '../screens/VenueList';
import ArtistList from '../screens/ArtistList';
import EventDetails from '../screens/EventDetails';
import ReadMore from '../screens/ReadMore';
import VenueDetails from '../screens/VenueDetails';
import ArtistDetails from '../screens/ArtistDetails';
import RecentEventList from '../screens/RecentEventList';
import MonthEventList from '../screens/MonthEventList';
import TicketType from '../screens/TicketType';
import Tabs from '../navigation/Tabs';
import NewPassword from '../screens/NewPassword';

const Stack = createStackNavigator();

const AuthNavigator = () => {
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

            {/* Home */}
            <Stack.Screen name="Home"component={Tabs} />

            {/* Events */}
            <Stack.Screen name="Events" component={Events} />

            {/* Login */}
            <Stack.Screen name="Login" component={Login} />   

            {/* Register */}
            <Stack.Screen name="Register" component={Register} />      

            {/* Password */}
            <Stack.Screen name="Password" component={Password} />      

            {/* EventList */}
            <Stack.Screen name="EventList" component={EventList} /> 

            {/* VenueList */}
            <Stack.Screen name="VenueList" component={VenueList} /> 

            {/* ArtistList */}
            <Stack.Screen name="ArtistList" component={ArtistList} /> 

            {/* RecentEventList */}
            <Stack.Screen name="RecentEventList" component={RecentEventList} /> 

            {/* MonthEventList */}
            <Stack.Screen name="MonthEventList" component={MonthEventList}  /> 

            {/* EventDetails */}
            <Stack.Screen name="EventDetails" options={{gestureEnabled: false}} component={EventDetails} /> 

            {/* ReadMore */}
            <Stack.Screen name="ReadMore" component={ReadMore} />   

            {/* VenueDetails */}
            <Stack.Screen name="VenueDetails" component={VenueDetails} />      

            {/* ArtistDetails */}
            <Stack.Screen name="ArtistDetails" component={ArtistDetails} />     

            {/* TicketType */}
            <Stack.Screen name="TicketType" component={TicketType} />    

            {/* NewPassword */}
            <Stack.Screen name="NewPassword" component={NewPassword} />     

            {/* SearchItem */}
            <Stack.Screen name="SearchItem" options={{gestureEnabled: false}} component={SearchItem} /> 
            


        </Stack.Navigator>
  )
}

export default AuthNavigator
