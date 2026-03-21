import { KeyboardAvoidingView, Platform, Text, View, StyleSheet, Dimensions, Pressable } from 'react-native'

const { height, width } = Dimensions.get('window');

export const LoginScreen = () => {
    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={styles.cardContainer}>

                <Text>Login</Text>

                <View>
                    <Pressable
                        onPress={() => console.log('hola')}
                    >
                        <Text>Boton</Text>

                    </Pressable>
                </View>

            </View>



        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'flex-end',
    },

    cardContainer: {
        width: width * 0.90,
        height: height * 0.70,
        backgroundColor: 'white',
        borderRadius: 30,
        paddingHorizontal: 32,
        paddingTop: 40,
        alignSelf: 'center',
        marginVertical: 'auto',
    },
});