import React from 'react'
import { View, Image } from 'react-native'
import { colours } from '../constants'

const TabIcon = ({focused, icon}) => {
    return (
        <View
            style={{
                alignItems: 'center',
                justifyContent: 'center',
                height: 80,
                width: 50
            }}
        >
            <Image 
                source={icon}
                resizeMode="contain"
                style={{
                    width: 22,
                    height: 22,
                    tintColor: focused ? colours.purple : colours.gray
                }}
            />

            {focused &&
                <View 
                    style={{
                        position: 'absolute',
                        left: 22,
                        right: 0,
                        bottom: 21,
                        width: 4,
                        height: 4,
                        borderRadius: 50,
                        backgroundColor: colours.purple,
                        zIndex: 3
                    }}
                />
            }
        </View>
    )
}

export default TabIcon