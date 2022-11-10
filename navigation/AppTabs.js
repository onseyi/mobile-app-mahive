import React, { useContext } from 'react';
import { Platform } from 'react-native';
import {createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { TabIcon } from '../components'
import { colours, icons } from '../constants'

import Home from '../screens/Home';
import Events from '../screens/Events';
import Panel from '../screens/Panel';
import AuthContext from '../auth/context';

const Tab = createBottomTabNavigator();

const AppTabs = () => {
    const { user } = useContext(AuthContext);
    return (
        <Tab.Navigator initialRouteName={user?.user?.firstLogin == 1 ? 'Panel' : 'HomeMain' }>

            {/* Home */}
            <Tab.Screen 
                name="HomeMain"
                component={Home}
                options={{                    
                    tabBarIcon: ({focused}) => <TabIcon focused={focused} icon={icons.home} />,
                    'headerShown':false,
                    'tabBarShowLabel': false,         
                    "tabBarStyle": [
                        {
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            elevation: 0,
                            backgroundColor: "white",
                            borderTopWidth:1,
                            borderTopColor: colours.gray0,
                            height: Platform.OS === "android" ? 50 : 90
                        },
                        null
                    ]  
                }}
            />



            {/* Events */}
            <Tab.Screen 
              name="Events"
              component={Events}
              options={{
                tabBarIcon: ({focused}) => <TabIcon focused={focused} icon={icons.event} />,
                'headerShown':false,
                'tabBarShowLabel': false,         
                "tabBarStyle": [
                    {
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        elevation: 0,
                        backgroundColor: "white",
                        borderTopWidth:1,
                        borderTopColor: colours.gray0,
                        height: Platform.OS === "android" ? 50 : 90
                    },
                    null
                ]  
            }}
            />



            {/* Login */}
            <Tab.Screen 
                name="Panel"
                component={Panel}
                options={{
                    tabBarIcon: ({focused}) => <TabIcon focused={focused} icon={icons.user} />,
                    'headerShown':false,
                    'tabBarShowLabel': false,         
                    "tabBarStyle": [
                        {
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            elevation: 0,
                            backgroundColor: "white",
                            borderTopWidth:1,
                            borderTopColor: colours.gray0,
                            height: Platform.OS === "android" ? 50 : 90
                        },
                        null
                    ]  
                }}
            />
        </Tab.Navigator>
    )
}

export default AppTabs