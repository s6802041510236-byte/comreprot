import { Repair } from '@/resources/repairs';
import { useTheme } from '@/theme/ThemeContext';
import api from '@/utils/crud-api';
import { Link } from 'expo-router';
import {
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const statusColors = {
  Received: '#60A5FA',
  Diagnosing: '#FBBF24',
  'In Repair': '#A78BFA',
  'Ready for pickup': '#34D399',
};

export default function RepairCard({
  repair,
  refresh,
}: {
  repair: Repair;
  refresh: () => Promise<void>;
}) {
  const { colors } = useTheme();

  const remove = async () => {
    let confirmed = false;

    // Expo Web
    if (Platform.OS === 'web') {
      confirmed = window.confirm(
        `Delete repair ticket?\n\nRemove ticket for ${repair.customer}?`
      );
    } else {
      // Android / iOS
      confirmed = await new Promise<boolean>((resolve) => {
        Alert.alert(
          'Delete repair ticket?',
          `Remove ticket for ${repair.customer}?`,
          [
            {
              text: 'Cancel',
              style: 'cancel',
              onPress: () => resolve(false),
            },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: () => resolve(true),
            },
          ]
        );
      });
    }

    if (!confirmed) {
      return;
    }

    try {
      console.log('Deleting repair:', repair.id);

      await api.delete(`/repairs/${repair.id}`);

      console.log('Delete successful');

      await refresh();
    } catch (error: any) {
      console.error('Delete error:', error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Check that the repair server is running.';

      if (Platform.OS === 'web') {
        window.alert(
          `Could not delete ticket.\n\n${message}`
        );
      } else {
        Alert.alert(
          'Could not delete ticket',
          message
        );
      }
    }
  };

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.cardBorder,
        },
      ]}
    >
      {/* DEVICE */}
      <View
        style={[
          styles.device,
          {
            backgroundColor: colors.primarySoft,
          },
        ]}
      >
        <Text
          style={[
            styles.deviceIcon,
            {
              color: colors.primary,
            },
          ]}
        >
          ⌘
        </Text>
      </View>

      {/* INFORMATION */}
      <View style={styles.info}>
        <Text
          style={[
            styles.customer,
            {
              color: colors.text,
            },
          ]}
          numberOfLines={1}
        >
          {repair.customer}
        </Text>

        <Text
          style={[
            styles.deviceName,
            {
              color: colors.primary,
            },
          ]}
          numberOfLines={1}
        >
          {repair.device}
        </Text>

        <Text
          style={[
            styles.issue,
            {
              color: colors.muted,
            },
          ]}
          numberOfLines={1}
        >
          {repair.issue}
        </Text>

        <View style={styles.footer}>
          <Text
            style={[
              styles.status,
              {
                color: statusColors[repair.status],
                backgroundColor:
                  `${statusColors[repair.status]}20`,
              },
            ]}
          >
            {repair.status}
          </Text>

          <Text
            style={[
              styles.price,
              {
                color:
                  colors.text === '#F7FAFF'
                    ? '#F8C96A'
                    : '#C48700',
              },
            ]}
          >
            ฿{Number(repair.price).toLocaleString()}
          </Text>
        </View>
      </View>

      {/* ACTIONS */}
      <View style={styles.actions}>
        {/* EDIT */}
        <Link
          href={{
            pathname: '/editRepair',
            params: {
              ...repair,
              price: String(repair.price),
            },
          }}
          asChild
        >
          <Pressable
            style={({ pressed }) => [
              styles.edit,
              {
                backgroundColor: colors.primarySoft,
                borderColor: colors.cardBorder,
              },
              pressed && styles.pressed,
            ]}
          >
            <Text
              style={[
                styles.editText,
                {
                  color: colors.primary,
                },
              ]}
            >
              Edit
            </Text>
          </Pressable>
        </Link>

        {/* DELETE */}
        <Pressable
          onPress={remove}
          hitSlop={10}
          style={({ pressed }) => [
            styles.deleteButton,
            {
              backgroundColor: colors.dangerSoft,
            },
            pressed && styles.deletePressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Delete repair ticket for ${repair.customer}`}
        >
          <Text
            style={[
              styles.delete,
              {
                color: colors.danger,
              },
            ]}
          >
            ×
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 17,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  device: {
    width: 50,
    height: 61,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  deviceIcon: {
    fontSize: 25,
    fontWeight: '900',
  },

  info: {
    flex: 1,
    minWidth: 0,
  },

  customer: {
    fontSize: 16,
    fontWeight: '900',
  },

  deviceName: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },

  issue: {
    fontSize: 12,
    marginTop: 5,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },

  status: {
    fontSize: 10,
    fontWeight: '800',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    overflow: 'hidden',
  },

  price: {
    fontWeight: '900',
    fontSize: 13,
    marginLeft: 8,
  },

  actions: {
    alignItems: 'center',
    gap: 5,
    marginLeft: 6,
  },

  edit: {
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 5,
    paddingHorizontal: 9,
  },

  editText: {
    fontWeight: '800',
    fontSize: 11,
  },

  deleteButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
  },

  delete: {
    fontSize: 24,
    lineHeight: 24,
    textAlign: 'center',
    fontWeight: '600',
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },

  deletePressed: {
    opacity: 0.65,
    transform: [{ scale: 0.92 }],
  },
});