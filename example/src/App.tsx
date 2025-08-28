import { StyleSheet, View } from 'react-native';
import { GlobalProvider, ThemeProvider } from 'react-native-ui-lib-js';
import Test from './Component';
import { HyperLiquidContextProvider } from '@coin98-hyper/rn-modules/providers';
import { DetailSymbolScreen } from '@coin98-hyper/rn-modules/screens';
import { MainLayout, ThemedText } from '@coin98-hyper/rn-modules/components';

// const result = multiply(3, 7);

export default function App() {
  return (
    <View style={styles.container}>
      <MainLayout>
        <DetailSymbolScreen />
      </MainLayout>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});
