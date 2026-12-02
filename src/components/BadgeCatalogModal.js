import React, { useMemo } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { BADGE_CATALOG } from '../services/funStatsService';
import { spacing, radius, font } from '../theme/theme';

// Every badge a user can earn, with how to get it. `earnedIds` marks the
// viewer's own badges; `holders` (badgeId -> count) shows how many teammates
// already have each one.
export default function BadgeCatalogModal({ visible, onClose, earnedIds, holders, teamSize }) {
  const { colors, shadow } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.sheet, shadow.floating]}>
          <View style={styles.handle} />
          <Text style={styles.title}>📖 Всички значки</Text>
          <Text style={styles.subtitle}>
            {BADGE_CATALOG.length} значки · отключват се автоматично от историята ти
          </Text>

          <ScrollView style={{ flexGrow: 0 }} showsVerticalScrollIndicator={false}>
            {BADGE_CATALOG.map((b) => {
              const mine = earnedIds?.has(b.id);
              const count = holders?.[b.id] ?? 0;
              return (
                <View key={b.id} style={[styles.row, mine && styles.rowEarned]}>
                  <Text style={styles.emoji}>{b.emoji}</Text>
                  <View style={{ flex: 1 }}>
                    <View style={styles.titleRow}>
                      <Text style={styles.name}>{b.title}</Text>
                      {mine && <Text style={styles.mine}>✓ твоя</Text>}
                    </View>
                    <Text style={styles.desc}>{b.desc}</Text>
                    {!!b.hint && <Text style={styles.hint}>{b.hint}</Text>}
                    {!!teamSize && (
                      <Text style={styles.holders}>
                        {count ? `Имат я ${count} от ${teamSize} в отбора` : 'Още никой в отбора я няма'}
                      </Text>
                    )}
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <TouchableOpacity onPress={onClose} style={styles.close}>
            <Text style={styles.closeText}>Затвори</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const makeStyles = (colors) =>
  StyleSheet.create({
    backdrop: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
    sheet: {
      backgroundColor: colors.surface,
      borderTopLeftRadius: radius.xl,
      borderTopRightRadius: radius.xl,
      padding: spacing.xl,
      paddingBottom: spacing.md,
      maxHeight: '88%',
      width: '100%',
      maxWidth: 640,
      alignSelf: 'center',
    },
    handle: {
      width: 40,
      height: 4,
      borderRadius: 2,
      backgroundColor: colors.border,
      alignSelf: 'center',
      marginBottom: spacing.md,
    },
    title: { fontSize: font.lg, fontWeight: font.bold, color: colors.text },
    subtitle: { fontSize: font.sm, color: colors.textMuted, marginTop: 2, marginBottom: spacing.lg },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      padding: spacing.md,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: spacing.sm,
    },
    rowEarned: { borderColor: colors.star, borderWidth: 1.5 },
    emoji: { fontSize: 30, marginRight: spacing.md, width: 38, textAlign: 'center' },
    titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    name: { flex: 1, fontSize: font.base, fontWeight: font.bold, color: colors.text },
    mine: { fontSize: font.xs, color: colors.success, fontWeight: font.semibold, marginLeft: spacing.sm },
    desc: { fontSize: font.sm, color: colors.text, marginTop: 2 },
    hint: { fontSize: font.xs, color: colors.textMuted, marginTop: 2 },
    holders: { fontSize: font.xs, color: colors.textFaint, marginTop: 4 },
    close: { alignSelf: 'center', padding: spacing.md, marginTop: spacing.xs },
    closeText: { color: colors.textMuted, fontSize: font.base, fontWeight: font.semibold },
  });
