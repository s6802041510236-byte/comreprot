import RepairCard from '@/components/card';
import {
  Repair,
  REPAIR_STATUSES,
  RepairStatus,
} from '@/resources/repairs';
import { useTheme } from '@/theme/ThemeContext';
import api from '@/utils/crud-api';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function Index() {
  const [repairs, setRepairs] = useState<Repair[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] =
    useState<'All' | RepairStatus>('All');
  const [loading, setLoading] = useState(true);

  const {
    theme,
    colors,
    toggleTheme,
  } = useTheme();

  const getRepairs = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get<Repair[]>('/repairs');

      setRepairs(res.data);
    } catch (error) {
      console.error('Get repairs error:', error);
      setRepairs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getRepairs();
  }, [getRepairs]);

  const visible = useMemo(() => {
    const search = query.trim().toLowerCase();

    return repairs.filter((item) => {
      const matchesStatus =
        status === 'All' || item.status === status;

      const matchesSearch =
        !search ||
        `${item.customer} ${item.device} ${item.issue}`
          .toLowerCase()
          .includes(search);

      return matchesStatus && matchesSearch;
    });
  }, [repairs, query, status]);

  const received = repairs.filter(
    (item) => item.status === 'Received'
  ).length;

  const diagnosing = repairs.filter(
    (item) => item.status === 'Diagnosing'
  ).length;

  const repairing = repairs.filter(
    (item) => item.status === 'In Repair'
  ).length;

  const ready = repairs.filter(
    (item) => item.status === 'Ready for pickup'
  ).length;

  return (
    <SafeAreaView
      style={[
        styles.safe,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <View
        style={[
          styles.page,
          {
            backgroundColor: colors.background,
          },
        ]}
      >

        {/* ================= HEADER ================= */}

        <View style={styles.header}>
          <View>
            <View style={styles.brandRow}>
              <View
                style={[
                  styles.brandDot,
                  {
                    backgroundColor: colors.primary,
                  },
                ]}
              />

              <Text
                style={[
                  styles.brand,
                  {
                    color: colors.primary,
                  },
                ]}
              >
                BYTECARE
              </Text>
            </View>

            <Text
              style={[
                styles.title,
                {
                  color: colors.text,
                },
              ]}
            >
              Repair dashboard
            </Text>

            <Text
              style={[
                styles.headerSubtitle,
                {
                  color: colors.muted,
                },
              ]}
            >
              Manage your repair center
            </Text>
          </View>

          {/* HEADER BUTTONS */}

          <View style={styles.headerActions}>

            {/* THEME BUTTON */}

            <Pressable
              onPress={toggleTheme}
              style={[
                styles.themeButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.cardBorder,
                },
              ]}
            >
              <Text
                style={[
                  styles.themeIcon,
                  {
                    color: colors.text,
                  },
                ]}
              >
                {theme === 'dark' ? '☀' : '☾'}
              </Text>
            </Pressable>

            {/* LOGO */}

            <View
              style={[
                styles.logo,
                {
                  backgroundColor: colors.primary,
                },
              ]}
            >
              <Text
                style={[
                  styles.logoText,
                  {
                    color: colors.primaryDark,
                  },
                ]}
              >
                BC
              </Text>
            </View>
          </View>
        </View>

        {/* ================= BANNER ================= */}

        <View
          style={[
            styles.banner,
            {
              backgroundColor: colors.banner,
              borderColor: colors.bannerBorder,
            },
          ]}
        >
          <View style={styles.bannerGlow} />

          <View style={styles.bannerContent}>
            <View style={styles.bannerBadge}>
              <View style={styles.liveDot} />

              <Text style={styles.bannerLabel}>
                SERVICE CENTER
              </Text>
            </View>

            <Text style={styles.bannerTitle}>
              Keep every repair{'\n'}

              <Text
                style={[
                  styles.bannerAccent,
                  {
                    color: colors.primary,
                  },
                ]}
              >
                on track.
              </Text>
            </Text>

            <Text style={styles.bannerText}>
              Manage devices, service status, and
              estimates in one place.
            </Text>
          </View>

          <View style={styles.bannerIcon}>
            <Text
              style={[
                styles.bannerIconText,
                {
                  color: colors.primary,
                },
              ]}
            >
              ⌘
            </Text>
          </View>
        </View>

        {/* ================= STATISTICS ================= */}

        <View
          style={[
            styles.stats,
            {
              backgroundColor: colors.card,
              borderColor: colors.cardBorder,
            },
          ]}
        >
          <Stat
            value={String(repairs.length)}
            label="TOTAL"
            icon="▣"
            colors={colors}
          />

          <View
            style={[
              styles.statDivider,
              {
                backgroundColor: colors.cardBorder,
              },
            ]}
          />

          <Stat
            value={String(received)}
            label="RECEIVED"
            icon="↓"
            colors={colors}
          />

          <View
            style={[
              styles.statDivider,
              {
                backgroundColor: colors.cardBorder,
              },
            ]}
          />

          <Stat
            value={String(diagnosing)}
            label="CHECKING"
            icon="⌕"
            colors={colors}
          />

          <View
            style={[
              styles.statDivider,
              {
                backgroundColor: colors.cardBorder,
              },
            ]}
          />

          <Stat
            value={String(repairing)}
            label="IN REPAIR"
            icon="⚙"
            colors={colors}
          />

          <View
            style={[
              styles.statDivider,
              {
                backgroundColor: colors.cardBorder,
              },
            ]}
          />

          <Stat
            value={String(ready)}
            label="READY"
            icon="✓"
            colors={colors}
          />
        </View>

        {/* ================= SEARCH ================= */}

        <View
          style={[
            styles.search,
            {
              backgroundColor: colors.card,
              borderColor: colors.cardBorder,
            },
          ]}
        >
          <Text
            style={[
              styles.searchIcon,
              {
                color: colors.primary,
              },
            ]}
          >
            ⌕
          </Text>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search customer, device or issue..."
            placeholderTextColor={colors.muted}
            style={[
              styles.searchInput,
              {
                color: colors.text,
              },
            ]}
          />

          {query.length > 0 && (
            <Pressable
              onPress={() => setQuery('')}
              style={[
                styles.clearButton,
                {
                  backgroundColor: colors.inputBorder,
                },
              ]}
            >
              <Text
                style={[
                  styles.clearText,
                  {
                    color: colors.text,
                  },
                ]}
              >
                ×
              </Text>
            </Pressable>
          )}
        </View>

        {/* ================= FILTER ================= */}

        <FlatList
          horizontal
          data={['All', ...REPAIR_STATUSES] as const}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setStatus(item)}
              style={[
                styles.filter,
                {
                  backgroundColor: colors.filter,
                  borderColor: colors.filterBorder,
                },
                status === item && {
                  borderColor: colors.primary,
                  backgroundColor: colors.primarySoft,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  {
                    color: colors.muted,
                  },
                  status === item && {
                    color: colors.primary,
                  },
                ]}
              >
                {item}
              </Text>
            </Pressable>
          )}
        />

        {/* ================= SECTION ================= */}

        <View style={styles.listHeader}>
          <View>
            <Text
              style={[
                styles.section,
                {
                  color: colors.text,
                },
              ]}
            >
              Repair tickets
            </Text>

            <Text
              style={[
                styles.sectionSubtitle,
                {
                  color: colors.muted,
                },
              ]}
            >
              Recent service requests
            </Text>
          </View>

          <View
            style={[
              styles.countBadge,
              {
                backgroundColor: colors.card,
              },
            ]}
          >
            <Text
              style={[
                styles.count,
                {
                  color: colors.primary,
                },
              ]}
            >
              {visible.length}
            </Text>

            <Text
              style={[
                styles.countLabel,
                {
                  color: colors.muted,
                },
              ]}
            >
              shown
            </Text>
          </View>
        </View>

        {/* ================= LIST ================= */}

        {loading ? (
          <View style={styles.loading}>
            <ActivityIndicator
              size="large"
              color={colors.primary}
            />

            <Text
              style={[
                styles.loadingText,
                {
                  color: colors.muted,
                },
              ]}
            >
              Loading repair tickets...
            </Text>
          </View>
        ) : (
          <FlatList
            data={visible}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <RepairCard
                repair={item}
                refresh={getRepairs}
              />
            )}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.empty}>
                <View
                  style={[
                    styles.emptyIcon,
                    {
                      backgroundColor: colors.card,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.emptyIconText,
                      {
                        color: colors.primary,
                      },
                    ]}
                  >
                    ⌕
                  </Text>
                </View>

                <Text
                  style={[
                    styles.emptyTitle,
                    {
                      color: colors.text,
                    },
                  ]}
                >
                  No repair tickets
                </Text>

                <Text
                  style={[
                    styles.emptyText,
                    {
                      color: colors.muted,
                    },
                  ]}
                >
                  Try another search or create a new
                  repair ticket.
                </Text>
              </View>
            }
          />
        )}

        {/* ================= NEW TICKET ================= */}

        <Pressable
          onPress={() => router.push('/addRepair')}
          style={({ pressed }) => [
            styles.fab,
            {
              backgroundColor: colors.primary,
            },
            pressed && styles.fabPressed,
          ]}
        >
          <View style={styles.fabIcon}>
            <Text style={styles.fabPlus}>
              +
            </Text>
          </View>

          <View>
            <Text style={styles.fabSmall}>
              SERVICE
            </Text>

            <Text style={styles.fabText}>
              New ticket
            </Text>
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

/* ================= STAT ================= */

function Stat({
  value,
  label,
  icon,
  colors,
}: {
  value: string;
  label: string;
  icon: string;
  colors: any;
}) {
  return (
    <View style={styles.stat}>
      <View style={styles.statIcon}>
        <Text
          style={[
            styles.statIconText,
            {
              color: colors.muted,
            },
          ]}
        >
          {icon}
        </Text>
      </View>

      <Text
        style={[
          styles.statValue,
          {
            color: colors.text,
          },
        ]}
      >
        {value}
      </Text>

      <Text
        style={[
          styles.statLabel,
          {
            color: colors.muted,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },

  page: {
    flex: 1,
    paddingHorizontal: 20,
  },

  /* Header */

  header: {
    paddingTop: 18,
    paddingBottom: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  brandDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 7,
  },

  brand: {
    fontWeight: '900',
    fontSize: 11,
    letterSpacing: 2,
  },

  title: {
    fontWeight: '900',
    fontSize: 27,
    marginTop: 4,
  },

  headerSubtitle: {
    fontSize: 12,
    marginTop: 3,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  themeButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  themeIcon: {
    fontSize: 20,
  },

  logo: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoText: {
    fontWeight: '900',
    fontSize: 13,
  },

  /* Banner */

  banner: {
    height: 178,
    borderRadius: 23,
    padding: 20,
    marginTop: 19,
    overflow: 'hidden',
    borderWidth: 1,
    flexDirection: 'row',
  },

  bannerGlow: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    right: -70,
    top: -60,
    backgroundColor: '#155B82',
    opacity: 0.45,
  },

  bannerContent: {
    flex: 1,
  },

  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#55E6A5',
    marginRight: 7,
  },

  bannerLabel: {
    color: '#9CE3FF',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  bannerTitle: {
    color: '#F6FBFF',
    fontSize: 23,
    fontWeight: '900',
    lineHeight: 27,
    marginTop: 10,
  },

  bannerAccent: {
    fontWeight: '900',
  },

  bannerText: {
    color: '#B5D3E5',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 7,
    maxWidth: 280,
  },

  bannerIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(85,199,255,0.13)',
    borderWidth: 1,
    borderColor: 'rgba(85,199,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },

  bannerIconText: {
    fontSize: 31,
    fontWeight: '900',
  },

  /* Statistics */

  stats: {
    borderRadius: 17,
    paddingVertical: 11,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },

  stat: {
    flex: 1,
    alignItems: 'center',
  },

  statIcon: {
    marginBottom: 2,
  },

  statIconText: {
    fontSize: 10,
  },

  statValue: {
    fontSize: 17,
    fontWeight: '900',
  },

  statLabel: {
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginTop: 2,
  },

  statDivider: {
    width: 1,
    height: 28,
  },

  /* Search */

  search: {
    height: 49,
    borderRadius: 14,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
  },

  searchIcon: {
    fontSize: 22,
    marginRight: 9,
  },

  searchInput: {
    fontSize: 13,
    flex: 1,
  },

  clearButton: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  clearText: {
    fontSize: 18,
    lineHeight: 20,
  },

  /* Filter */

  filterScroll: {
    height: 54,
    flexGrow: 0,
    marginTop: 4,
    marginBottom: 3,
  },

  filterList: {
    height: 54,
    alignItems: 'center',
    paddingRight: 20,
    gap: 8,
  },

  filter: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },

  filterText: {
    fontSize: 11,
    fontWeight: '800',
  },

  /* Section */

  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
  },

  section: {
    fontSize: 18,
    fontWeight: '900',
  },

  sectionSubtitle: {
    fontSize: 10,
    marginTop: 2,
  },

  countBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  count: {
    fontSize: 12,
    fontWeight: '900',
    marginRight: 4,
  },

  countLabel: {
    fontSize: 9,
  },

  /* List */

  list: {
    paddingBottom: 100,
  },

  loading: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50,
  },

  loadingText: {
    fontSize: 12,
    marginTop: 10,
  },

  empty: {
    alignItems: 'center',
    paddingTop: 45,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },

  emptyIconText: {
    fontSize: 27,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '900',
  },

  emptyText: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  /* FAB */

  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    height: 58,
    paddingLeft: 7,
    paddingRight: 18,
    borderRadius: 18,
    alignItems: 'center',
    flexDirection: 'row',
    elevation: 8,
    shadowColor: '#55C7FF',
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },

  fabPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },

  fabIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#35B6F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
  },

  fabPlus: {
    color: '#06111D',
    fontSize: 25,
    lineHeight: 27,
    fontWeight: '500',
  },

  fabSmall: {
    color: '#126589',
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 1,
  },

  fabText: {
    color: '#071522',
    fontWeight: '900',
    fontSize: 13,
    marginTop: 1,
  },
});