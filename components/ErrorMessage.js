import React from 'react'
import { StyleSheet } from 'react-native'
import { colours } from '../constants';
import TextSemibold from '../constants/TextSemibold';

const ErrorMessage = ( {error, visible} ) => {
    if (!visible || !error) return null;

  return <TextSemibold style={styles.fontValidate}>
            {error}
        </TextSemibold>
}

export default ErrorMessage

const styles = StyleSheet.create({
    fontValidate:{
        color: colours.darkRed,
        fontSize: 12    
    }
})