import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { JSX, useEffect, useState } from 'react';
import { IconPencil, IconCircle, IconX } from '@tabler/icons-react-native';
import { winningSequences } from './utils/winningSequences';
import Snackbar from 'react-native-snackbar';

export default function App(): JSX.Element {
  const [turn, setTurn] = useState<string>('X');
  const [XPositions, setXPositions] = useState<number[]>([]);
  const [OPositions, setOPositions] = useState<number[]>([]);
  const [XWins, setXWins] = useState<boolean>(false);
  const [OWins, setOWins] = useState<boolean>(false);

  useEffect(() => {
    const xWins = winningSequences.some(seq =>
      seq.every(pos => XPositions.includes(pos)),
    );
    if (xWins) setXWins(true);

    const oWins = winningSequences.some(seq =>
      seq.every(pos => OPositions.includes(pos)),
    );
    if (oWins) setOWins(true);
  }, [XPositions, OPositions]);

  function handleReloadGame(): void {
    setXPositions([]);
    setOPositions([]);
    setXWins(false);
    setOWins(false);
    setTurn('X');
  }
  function handleGame(cell: number): void {
    if (XPositions.includes(cell) || OPositions.includes(cell)) {
      Snackbar.show({
        text: 'Cell Already Filled',
        duration: Snackbar.LENGTH_SHORT,
        backgroundColor: '#F59E0B',
        textColor: '#1F2937',
      });
      return;
    } else {
      if (turn === 'X') {
        setXPositions(prev => [...prev, cell]);

        setTurn('O');
      } else {
        setOPositions(prev => [...prev, cell]);
        setTurn('X');
      }
    }
  }
  return (
    <View style={styles.container}>
      <View
        style={[
          {
            backgroundColor:
              XWins || OWins
                ? '#10a317'
                : XPositions.length + OPositions.length === 9
                ? '#c9a31b'
                : turn === 'X'
                ? '#cc2222'
                : '#2258cc',
          },
          styles.statusContainer,
        ]}
      >
        {XWins ? (
          <Text style={styles.text}>{`Player X Wins !`}</Text>
        ) : OWins ? (
          <Text style={styles.text}>{`Player O Wins !`}</Text>
        ) : XPositions.length + OPositions.length === 9 ? (
          <Text style={styles.text}>{`Its a Draw !`}</Text>
        ) : (
          <Text style={styles.text}>{`Player ${turn}'s Turn`}</Text>
        )}
      </View>
      <View style={styles.gameContainer}>
        {Array.from({ length: 9 }).map((_, index) => (
          <TouchableOpacity
            key={index}
            style={styles.iconContainer}
            onPress={() => {
              XWins || OWins ? null : handleGame(index);
            }}
          >
            {XPositions.includes(index) ? (
              <IconX size={45} color={'#cc2222'} />
            ) : OPositions.includes(index) ? (
              <IconCircle size={45} color={'#2258cc'} />
            ) : (
              <IconPencil
                size={45}
                color={'#efefef'}
                style={styles.iconStyle}
              />
            )}
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.buttonStyle} onPress={handleReloadGame}>
          <Text style={styles.text}>Reload Game</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 50,
  },

  statusContainer: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    width: '90%',
    height: 70,
    justifyContent: 'center',
  },
  gameContainer: {
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '33.3%',
    height: 100,
    padding: 10,
    borderStyle: 'dashed',
    borderColor: '#efefef47',
    borderWidth: 1,
  },
  iconStyle: {
    opacity: 0.7,
  },
  text: {
    color: '#efefef',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonStyle: {
    backgroundColor: '#7514ae',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 10,
    width: '90%',
  },
});
