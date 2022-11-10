import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Image } from 'react-native-expo-image-cache'
import { colours } from '../constants';
import { MaterialIcons } from '@expo/vector-icons';
import TextSemibold from '../constants/TextSemibold';


const CardDetail = ({host, eimage, title, subtitle}) => {
  return (
    <View style={styles.alistInner} >
    <View style={styles.artistCv} >

                {/* --------- Artist Image --------- */}
                <View
                style={styles.mRight}
                >
                    <Image 
                        uri = { host + '/' + eimage }
                        resizeMode="cover"
                        style={styles.artistImg}
                    /> 
                </View>

                {/* --------- Artist Title --------- */}
                <View>
                    <TextSemibold style={styles.cap}>
                    { title }  
                    </TextSemibold>
                    <TextSemibold style={styles.txtSub}>
                    { subtitle }
                    </TextSemibold>
                </View>

    </View>

    <MaterialIcons name="keyboard-arrow-right" size={26} color={colours.gray5} />
</View>
  )
}

export default CardDetail

const styles = StyleSheet.create({
    alistInner:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderColor: colours.gray0,
        borderBottomWidth: 1,
        marginHorizontal: 20 
      },
      artistCv:{
        flexDirection: 'row',
        alignItems: 'center'
      },
      artistImg:{
        width: 50,
        height: 48,
        borderRadius: 3,
      },
      mRight:{
        marginRight: 10
      },
      cap:{
        textTransform: 'capitalize'
      },
      txtSub:{
        color: colours.lightPurple1,
        fontSize: 11
      },
})