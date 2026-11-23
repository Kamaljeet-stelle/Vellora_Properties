import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import {
  Bookmark,
  Home,
  Search,
  Tag,
  User,
  type LucideIcon,
} from 'lucide-react-native';
import {
  HomeScreen,
  ProfileScreen,
  SavedScreen,
  SearchScreen,
  SellScreen,
} from '../screens';
import { AppTabBar } from './AppTabBar';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

type IconProps = { color: string; size: number };
const icon = (Icon: LucideIcon, { color, size }: IconProps) => (
  <Icon color={color} size={size} strokeWidth={1.5} />
);
const HomeIcon = (p: IconProps) => icon(Home, p);
const SearchIcon = (p: IconProps) => icon(Search, p);
const SavedIcon = (p: IconProps) => icon(Bookmark, p);
const SellIcon = (p: IconProps) => icon(Tag, p);
const ProfileIcon = (p: IconProps) => icon(User, p);

const renderTabBar = (props: BottomTabBarProps) => <AppTabBar {...props} />;

export function BottomTabs() {
  return (
    <Tab.Navigator tabBar={renderTabBar} screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: HomeIcon }}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{ tabBarIcon: SearchIcon }}
      />
      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{ tabBarIcon: SavedIcon }}
      />
      <Tab.Screen
        name="Sell"
        component={SellScreen}
        options={{ tabBarIcon: SellIcon }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: ProfileIcon }}
      />
    </Tab.Navigator>
  );
}
