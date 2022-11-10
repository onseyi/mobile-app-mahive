import React from 'react'
import { StyleSheet, View } from 'react-native'
import TextBold from '../constants/TextBold';
import { Image } from 'react-native-expo-image-cache'
import { colours } from '../constants';
import  { artistban }  from '../api/listings'

function shortletter(str, num){
    const res = str.substring(0, num);
    return str.length  < 10 ? res : res+'..';
}

const CardProfile = ({eimage, title}) => {
  return (
      <View style={styles.artline}>
        <Image 
            uri = { artistban + '/' + eimage }
            resizeMode="cover"
            style={styles.artistImg}
        />                                                        

        <TextBold style={styles.aTxt}>
            { shortletter(title, 9) }
        </TextBold>
      </View>
  )
}

export default CardProfile

const styles = StyleSheet.create({
    artistImg:{
        width: 48,
        height: 48,
        borderRadius: 50        
    },
    aTxt:{
        fontSize: 9,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    artline:{
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 20
    }
})