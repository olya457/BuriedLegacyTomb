import React from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {theme} from '../theme/theme';
import type {RootStackParamList} from '../types/navigation';
import DossierDetailScreen from '../screens/DossierDetailScreen';
import ClueTrialScreen from '../screens/ClueTrialScreen';
import TrialReportScreen from '../screens/TrialReportScreen';
import LoadingScreen from '../screens/LoadingScreen';
import MainTabsScreen from '../screens/MainTabsScreen';
import FieldNoteEditorScreen from '../screens/FieldNoteEditorScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import CipherChamberScreen from '../screens/CipherChamberScreen';
import SecretSiteScreen from '../screens/SecretSiteScreen';
import RelicAssemblyGameScreen from '../screens/RelicAssemblyGameScreen';
import RelicAssemblyResultScreen from '../screens/RelicAssemblyResultScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.bg,
    card: theme.colors.bg,
    text: theme.colors.text,
    border: theme.colors.border,
    primary: theme.colors.gold,
  },
};

function AppNavigator(): React.JSX.Element {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Loading"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: {backgroundColor: theme.colors.bg},
        }}>
        <Stack.Screen name="Loading" component={LoadingScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="MainTabs" component={MainTabsScreen} />
        <Stack.Screen name="SecretSite" component={SecretSiteScreen} />
        <Stack.Screen name="DossierDetail" component={DossierDetailScreen} />
        <Stack.Screen name="FieldNoteEditor" component={FieldNoteEditorScreen} />
        <Stack.Screen name="ClueTrial" component={ClueTrialScreen} />
        <Stack.Screen name="TrialReport" component={TrialReportScreen} />
        <Stack.Screen name="CipherChamber" component={CipherChamberScreen} />
        <Stack.Screen name="RelicAssemblyGame" component={RelicAssemblyGameScreen} />
        <Stack.Screen name="RelicAssemblyResult" component={RelicAssemblyResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;
