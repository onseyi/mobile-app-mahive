import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'react-native-expo-image-cache';
import { userban } from '../api/listings';
import { colours } from '../constants';

const Viewers = ({attendData, sizeImages, numCount}) => {
    return (
        <View style={styles.vRow}>
            {attendData.map((attendData, index) => 
                <View 
                    key={index} 
                    style={(numCount == 2) ? styles.two : (numCount == 3) ? styles.three : styles.one}
                >
                    <Image 
                        uri={userban + '/' + attendData.user_image} 
                        style={ (sizeImages == 'large') ? styles.imgViewer : styles.imgViewerSm}
                    />
                </View>  
            )}
        </View>
    )
}

export default Viewers;

const styles = StyleSheet.create({
    vRow:{flexDirection: 'row'},
    imgViewer:{
            width: 35,
            height: 35,
            borderRadius: 50,
            marginHorizontal: 2,
            borderColor: colours.white,
            borderWidth: 1,
    },
    imgViewerSm:{
        width: 25,
        height: 25,
        borderRadius: 50,
        marginHorizontal: 2,
        borderColor: colours.white,
        borderWidth: 1,
    },    
    one:{
        position: 'relative',
        maxWidth: '25%',
        marginLeft: -3
    },
    two:{
        position: 'relative',
        maxWidth: '50%',
        marginLeft: -3
    },
    three:{
        position: 'relative',
        maxWidth: '24%',
        marginLeft: -3
    },
});
