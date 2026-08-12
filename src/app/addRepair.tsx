import {
  REPAIR_STATUSES,
  RepairStatus,
} from '@/resources/repairs';
import { useTheme } from '@/theme/ThemeContext';
import api from '@/utils/crud-api';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { v4 as uuidv4 } from 'uuid';

export default function AddRepair() {
  const router = useRouter();
  const { colors } = useTheme();

  const [customer, setCustomer] =
    useState('');

  const [device, setDevice] =
    useState('');

  const [issue, setIssue] =
    useState('');

  const [price, setPrice] =
    useState('0');

  const [status, setStatus] =
    useState<RepairStatus>('Received');

  const [saving, setSaving] =
    useState(false);

  const save = async () => {
    if (
      !customer.trim() ||
      !device.trim() ||
      !issue.trim() ||
      Number(price) < 0
    ) {
      Alert.alert(
        'Check your entry',
        'Please enter customer, device, issue, and a valid estimate.'
      );

      return;
    }

    try {
      setSaving(true);

      await api.post('/repairs', {
        id: uuidv4(),

        customer:
          customer.trim(),

        device:
          device.trim(),

        issue:
          issue.trim(),

        price:
          Number(price),

        status,

        // สำคัญสำหรับ Reports
        createdAt:
          new Date().toISOString(),
      });

      Alert.alert(
        'Ticket created',
        'The repair ticket has been created successfully.',
        [
          {
            text: 'OK',
            onPress: () =>
              router.replace('/'),
          },
        ]
      );
    } catch (error) {
      console.error(
        'Create repair error:',
        error
      );

      Alert.alert(
        'Could not create ticket',
        'Please check that the repair server is running.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView
      style={[
        styles.safe,
        {
          backgroundColor:
            colors.background,
        },
      ]}
    >
      <ScrollView
        contentContainerStyle={
          styles.page
        }
        showsVerticalScrollIndicator={
          false
        }
      >

        {/* ================= BACK ================= */}

        <Pressable
          onPress={() =>
            router.back()
          }
          style={styles.backButton}
        >
          <Text
            style={[
              styles.backArrow,
              {
                color:
                  colors.primary,
              },
            ]}
          >
            ‹
          </Text>

          <Text
            style={[
              styles.back,
              {
                color:
                  colors.primary,
              },
            ]}
          >
            Back to dashboard
          </Text>
        </Pressable>

        {/* ================= HEADER ================= */}

        <View style={styles.header}>
          <View
            style={
              styles.headerContent
            }
          >
            <View style={styles.badge}>
              <View
                style={[
                  styles.badgeDot,
                  {
                    backgroundColor:
                      colors.primary,
                  },
                ]}
              />

              <Text
                style={[
                  styles.badgeText,
                  {
                    color:
                      colors.primary,
                  },
                ]}
              >
                NEW SERVICE
              </Text>
            </View>

            <Text
              style={[
                styles.title,
                {
                  color:
                    colors.text,
                },
              ]}
            >
              New repair ticket
            </Text>

            <Text
              style={[
                styles.subtitle,
                {
                  color:
                    colors.muted,
                },
              ]}
            >
              Register a device and
              record the reported issue.
            </Text>
          </View>

          <View
            style={[
              styles.headerIcon,
              {
                backgroundColor:
                  colors.primarySoft,
                borderColor:
                  colors.cardBorder,
              },
            ]}
          >
            <Text
              style={[
                styles.headerIconText,
                {
                  color:
                    colors.primary,
                },
              ]}
            >
              +
            </Text>
          </View>
        </View>

        {/* ================= FORM ================= */}

        <View
          style={[
            styles.form,
            {
              backgroundColor:
                colors.card,
              borderColor:
                colors.cardBorder,
            },
          ]}
        >
          <Text
            style={[
              styles.formTitle,
              {
                color:
                  colors.text,
              },
            ]}
          >
            Ticket information
          </Text>

          <Text
            style={[
              styles.formSubtitle,
              {
                color:
                  colors.muted,
              },
            ]}
          >
            Enter the customer and
            device details.
          </Text>

          {/* CUSTOMER */}

          <Field
            label="CUSTOMER NAME"
            value={customer}
            onChangeText={setCustomer}
            placeholder="e.g. Alex Morgan"
            colors={colors}
          />

          {/* DEVICE */}

          <Field
            label="DEVICE"
            value={device}
            onChangeText={setDevice}
            placeholder="e.g. ASUS VivoBook 15"
            colors={colors}
          />

          {/* ISSUE */}

          <Field
            label="REPORTED ISSUE"
            value={issue}
            onChangeText={setIssue}
            placeholder="e.g. Does not power on"
            multiline
            colors={colors}
          />

          {/* PRICE */}

          <Field
            label="ESTIMATE (THB)"
            value={price}
            onChangeText={setPrice}
            placeholder="0"
            keyboardType="decimal-pad"
            colors={colors}
          />

          {/* ================= STATUS ================= */}

          <View
            style={
              styles.statusSection
            }
          >
            <Text
              style={[
                styles.label,
                {
                  color:
                    colors.muted,
                },
              ]}
            >
              SERVICE STATUS
            </Text>

            <View
              style={styles.statuses}
            >
              {REPAIR_STATUSES.map(
                (item) => {
                  const active =
                    status === item;

                  return (
                    <Pressable
                      key={item}
                      onPress={() =>
                        setStatus(item)
                      }
                      style={[
                        styles.status,
                        {
                          backgroundColor:
                            colors.input,
                          borderColor:
                            colors.inputBorder,
                        },
                        active && {
                          backgroundColor:
                            colors.primarySoft,
                          borderColor:
                            colors.primary,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.statusDot,
                          {
                            backgroundColor:
                              colors.muted,
                          },
                          active && {
                            backgroundColor:
                              colors.primary,
                          },
                        ]}
                      />

                      <Text
                        style={[
                          styles.statusText,
                          {
                            color:
                              colors.muted,
                          },
                          active && {
                            color:
                              colors.primary,
                          },
                        ]}
                      >
                        {item}
                      </Text>

                      {active && (
                        <Text
                          style={[
                            styles.check,
                            {
                              color:
                                colors.primary,
                            },
                          ]}
                        >
                          ✓
                        </Text>
                      )}
                    </Pressable>
                  );
                }
              )}
            </View>
          </View>

          {/* ================= CREATE ================= */}

          <Pressable
            onPress={save}
            disabled={saving}
            style={({ pressed }) => [
              styles.save,
              {
                backgroundColor:
                  colors.primary,
              },
              pressed &&
                styles.savePressed,
              saving &&
                styles.saveDisabled,
            ]}
          >
            {saving ? (
              <ActivityIndicator
                color={
                  colors.primaryDark
                }
              />
            ) : (
              <>
                <Text
                  style={[
                    styles.saveIcon,
                    {
                      color:
                        colors.primaryDark,
                    },
                  ]}
                >
                  ✓
                </Text>

                <Text
                  style={[
                    styles.saveText,
                    {
                      color:
                        colors.primaryDark,
                    },
                  ]}
                >
                  Create repair ticket
                </Text>
              </>
            )}
          </Pressable>
        </View>

        {/* ================= FOOTER ================= */}

        <Text
          style={[
            styles.footerText,
            {
              color:
                colors.muted,
            },
          ]}
        >
          BYTECARE • REPAIR MANAGEMENT SYSTEM
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================================================= */
/* FIELD */
/* ================================================= */

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  multiline = false,
  colors,
}: {
  label: string;
  value: string;
  onChangeText: (
    value: string
  ) => void;
  placeholder: string;
  keyboardType?:
    | 'default'
    | 'decimal-pad';
  multiline?: boolean;
  colors: any;
}) {
  return (
    <View style={styles.field}>
      <Text
        style={[
          styles.label,
          {
            color:
              colors.muted,
          },
        ]}
      >
        {label}
      </Text>

      <TextInput
        value={value}
        onChangeText={
          onChangeText
        }
        placeholder={
          placeholder
        }
        placeholderTextColor={
          colors.muted
        }
        keyboardType={
          keyboardType
        }
        multiline={
          multiline
        }
        numberOfLines={
          multiline ? 4 : 1
        }
        style={[
          styles.input,
          {
            backgroundColor:
              colors.input,
            borderColor:
              colors.inputBorder,
            color:
              colors.text,
          },
          multiline &&
            styles.textarea,
        ]}
      />
    </View>
  );
}

/* ================================================= */
/* STYLES */
/* ================================================= */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },

  page: {
    padding: 22,
    paddingBottom: 45,
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },

  backArrow: {
    fontSize: 29,
    lineHeight: 27,
    marginRight: 5,
  },

  back: {
    fontWeight: '800',
    fontSize: 13,
  },

  header: {
    marginTop: 25,
    flexDirection: 'row',
    justifyContent:
      'space-between',
    alignItems: 'center',
  },

  headerContent: {
    flex: 1,
    paddingRight: 15,
  },

  badge: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 7,
  },

  badgeText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.2,
  },

  title: {
    fontSize: 27,
    fontWeight: '900',
    marginTop: 7,
  },

  subtitle: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  headerIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerIconText: {
    fontSize: 28,
    fontWeight: '300',
  },

  form: {
    borderRadius: 22,
    padding: 18,
    marginTop: 24,
    borderWidth: 1,
  },

  formTitle: {
    fontSize: 17,
    fontWeight: '900',
  },

  formSubtitle: {
    fontSize: 11,
    marginTop: 3,
    marginBottom: 22,
  },

  field: {
    marginBottom: 17,
  },

  label: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 7,
  },

  input: {
    height: 49,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 13,
    fontSize: 13,
  },

  textarea: {
    height: 95,
    paddingTop: 13,
    textAlignVertical:
      'top',
  },

  statusSection: {
    marginTop: 2,
    marginBottom: 20,
  },

  statuses: {
    gap: 8,
  },

  status: {
    minHeight: 47,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 10,
  },

  statusText: {
    fontWeight: '700',
    fontSize: 12,
    flex: 1,
  },

  check: {
    fontSize: 16,
    fontWeight: '900',
  },

  save: {
    height: 53,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  savePressed: {
    opacity: 0.8,
    transform: [
      {
        scale: 0.98,
      },
    ],
  },

  saveDisabled: {
    opacity: 0.6,
  },

  saveIcon: {
    fontSize: 16,
    fontWeight: '900',
    marginRight: 7,
  },

  saveText: {
    fontWeight: '900',
    fontSize: 14,
  },

  footerText: {
    textAlign: 'center',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginTop: 25,
  },
});