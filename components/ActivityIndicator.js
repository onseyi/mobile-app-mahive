import React from 'react'
import LottieView from 'lottie-react-native'
import { View } from 'react-native-animatable';

const ActivityIndicator = ( {visible = false} ) => {
    if (!visible) return null;

    return  <View
                style={{
                    justifyContent: 'center',
                    alignItems: 'center'
                }}
            >
                    <LottieView 
                        autoPlay
                        loop
                        source={ require('../assets/animations/loader.json') }
                        style={{ width: 80, height: 80 }}
                    />
            </View>
}

export default ActivityIndicator