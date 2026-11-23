import { ScrollView, View } from 'react-native';
import {
  AgentRow,
  AppButton,
  AppText,
  SheetScreen,
  TextField,
} from '../../components';
import { PHONE_PREFIX } from '../../constants/appConstants';
import type { RootStackScreenProps } from '../../navigation/types';
import { useAppTheme } from '../../theme';
import { formatNumber } from '../../utils';
import { firstName } from './data';
import { useEnquiryForm } from './hooks/useEnquiryForm';
import { useEnquiryTarget } from './hooks/useEnquiryTarget';
import { styles } from './styles';

type Props = RootStackScreenProps<'ContactAgent'>;

export function ContactAgentScreen({ navigation, route }: Props) {
  const { agentId, propertyId } = route.params;
  const { colors } = useAppTheme();
  const { agent, property } = useEnquiryTarget(agentId, propertyId);
  const { values, errors, submitting, setField, submit } = useEnquiryForm({
    agent,
    property,
    onSent: navigation.goBack,
  });

  const title = agent ? `Email ${firstName(agent.name)}` : 'Email agent';

  return (
    <SheetScreen
      title={title}
      height="88%"
      footer={
        <AppButton
          title="Send enquiry"
          loading={submitting}
          disabled={!agent}
          onPress={submit}
        />
      }
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {agent ? (
          <View
            style={[
              styles.agentCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <AgentRow
              agent={agent}
              onPress={() =>
                navigation.replace('AgentProfile', { agentId: agent.id })
              }
            />
          </View>
        ) : null}
        {property ? (
          <AppText variant="caption" muted style={styles.about}>
            About{' '}
            <AppText variant="caption" color={colors.textPrimary}>
              {property.title}
            </AppText>{' '}
            · {property.currency} {formatNumber(property.price)}
          </AppText>
        ) : null}
        <TextField
          placeholder="Name"
          value={values.name}
          onChangeText={text => setField('name', text)}
          errorText={errors.name}
          autoCapitalize="words"
          textContentType="name"
          returnKeyType="next"
        />
        <TextField
          placeholder="Email"
          value={values.email}
          onChangeText={text => setField('email', text)}
          errorText={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="emailAddress"
        />
        <TextField
          prefix={PHONE_PREFIX}
          value={values.phone}
          onChangeText={text => setField('phone', text)}
          errorText={errors.phone}
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
          accessibilityLabel="Phone number"
        />
        <TextField
          placeholder="Message"
          value={values.message}
          onChangeText={text => setField('message', text)}
          errorText={errors.message}
          multiline
        />
      </ScrollView>
    </SheetScreen>
  );
}
