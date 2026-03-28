import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Typography } from './Typography';
import { Badge } from './Badge';
import { Card } from './Card';
import { Table } from '../types';
import { spacing, useTheme } from '../theme/theme';
import { differenceInMinutes } from 'date-fns';

interface TableCardProps {
  table: Table;
  onPress: (table: Table) => void;
}

export const TableCard: React.FC<TableCardProps> = ({ table, onPress }) => {
  const [minutesOccupied, setMinutesOccupied] = useState<number>(0);
  const { colors } = useTheme();

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (table.status === 'occupied' && table.occupiedAt) {
      // Calculate initial
      setMinutesOccupied(differenceInMinutes(Date.now(), table.occupiedAt));
      
      // Update every minute
      interval = setInterval(() => {
        setMinutesOccupied(differenceInMinutes(Date.now(), table.occupiedAt!));
      }, 60000);
    } else {
      setMinutesOccupied(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [table.status, table.occupiedAt]);

  const isWarning = table.status === 'occupied' && minutesOccupied >= 60;

  return (
    <TouchableOpacity onPress={() => onPress(table)} activeOpacity={0.7} style={styles.container}>
      <Card 
        style={[
          styles.card, 
          { backgroundColor: colors.status[table.status] + '20', borderColor: colors.status[table.status] + '40' },
          isWarning && { borderColor: colors.status.occupied, backgroundColor: colors.status.occupied + '1A' }
        ]}
      >
        <View style={styles.header}>
          <Typography variant="h2" color="text">T{table.number}</Typography>
          <Typography variant="caption" color="muted">Seats {table.capacity}</Typography>
        </View>
        
        <View style={styles.footer}>
          <Badge status={table.status} />
          {table.status === 'occupied' && (
            <Typography 
              variant="caption" 
              color={isWarning ? 'danger' : 'muted'}
              style={isWarning ? { color: colors.status.occupied, fontWeight: 'bold' } : undefined}
            >
              {minutesOccupied} min set
            </Typography>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 150,
    maxWidth: 250,
    margin: spacing.sm,
  },
  card: {
    height: 120,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  }
});
