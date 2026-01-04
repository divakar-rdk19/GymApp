import {View, Text, StyleSheet, TouchableOpacity, BackHandler} from 'react-native';
import { useState } from 'react';

export default function SelectLanguage(){
    const [selectedLanguage, setSelectedLanguage] = useState("English");
    const languages =[
        { id: 'Uzbek', label: 'Uzbek', flag: '🇺🇿' },
        { id: 'English', label: 'English', flag: '🇬🇧' },
        { id: 'Russian', label: 'Russian', flag: '🇷🇺' },
    ];
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.heading}>Select Language</Text>
                <Text style={{fontSize: 18, textAlign:'center', marginTop:8}}>Choose the language that suits you to continue.</Text>
            </View>
            <View style={{width: "100%"}}>
                {languages.map((lang) => {
                    const isSelected = selectedLanguage === lang.id;
                    return(
                        <View key={lang.id}>
                            <TouchableOpacity 
                                activeOpacity={0.8}
                                onPress={() => setSelectedLanguage(lang.id)}
                                style={[
                                    styles.languageButton, 
                                    isSelected && styles.activeButton
                                ]}>
                               <View style={styles.leftRow}>
                                    <Text style={styles.flag}>{lang.flag}</Text>
                                    <Text style={[styles.languageText, isSelected && styles.textActive]}>
                                        {lang.label}
                                    </Text>
                                    <View style={[styles.radioOuter, isSelected && styles.radioOuterActive]}>
                                        {isSelected && <View style={styles.radioInner}></View>}
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </View>
                    );
                })}
            </View>
            <View style={styles.footer}>
                <TouchableOpacity style={styles.loginButton}><Text style={[styles.loginFont, {color:'white'}]}>Login</Text></TouchableOpacity>
                <TouchableOpacity style={styles.registrationButton}><Text style={styles.loginFont}>Registration</Text></TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#F2F4F7',
        paddingHorizontal: 20,
        paddingBottom: 20
    },
    header:{
        alignItems:'center', 
        marginTop:80,
        marginBottom: 40
    },
    heading:{
        alignItems: 'center',
        fontSize: 30,
        fontWeight: 'bold',
    },
    languageButton:{
        backgroundColor:'white',
        width: "100%",
        height: 60,
        borderRadius: 50,
        marginTop: 8,
        justifyContent: 'center',
        paddingHorizontal: 20
    },
    activeButton:{
        backgroundColor:'black',
    },
    loginButton:{
        backgroundColor: 'black',
        width: "100%",
        height: 60,
        borderRadius: 50,
        marginTop: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loginFont:{
        fontSize: 20, 
        fontWeight:'bold',
        textAlign:'center'
    },
    registrationButton:{
        backgroundColor: 'white',
        width: "100%",
        height: 60,
        borderWidth:1,
        borderRadius: 50,
        marginTop: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },
    leftRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    flag: {
        fontSize: 20,
        marginRight: 12,
    },
    languageText: {
        fontSize: 18,
        fontWeight: '500',
        color: '#1A1F24',
        marginRight: 'auto'
    },
    textActive: {
        color: 'white',
    },
    footer: {
        width: '100%',
        flex:1,
        justifyContent: 'flex-end',
        alignItems: 'center'
    },
    radioOuter:{
        height: 22,
        width: 22,
        borderRadius: 11,
        borderWidth:2,
        borderColor: '#D0D0D0',
        alignItems:'center',
        justifyContent:'center'

    },
    radioOuterActive:{
        borderColor:'#A4FF33'
    },
    radioInner:{
        height: 10,
        width: 10,
        borderRadius: 5,
        backgroundColor:'#A4FF33'
    }
});