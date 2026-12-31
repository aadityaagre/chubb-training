using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp3.Collections_Exercise
{
    internal class TrainingRegistrationSystem
    {
        private readonly Dictionary<string, HashSet<string>> trainings;

        public int UniqueParticipantsCount
        {
            get
            {
                HashSet<string> names = new HashSet<string>();

                foreach(HashSet<string> participants in trainings.Values)
                {
                    names.UnionWith(participants);
                }

                return names.Count;
            }
        }

        public TrainingRegistrationSystem()
        {
            trainings = new Dictionary<string, HashSet<string>>();

            trainings.Add("C#", new HashSet<string>()
            {
                "Rahul", "Priya", "Amit"
            });

            trainings.Add("Angular", new HashSet<string>()
            {
                "Priya", "Sneha", "Rahul"
            });

            trainings.Add("SQL", new HashSet<string>()
            {
                "Amit", "Kiran", "Sneha"
            });
        }

        public bool RegisterNewParticipant(string participant, string training)
        {
            if (!trainings.ContainsKey(training)) return false;

            return trainings[training].Add(participant);
        }

        public bool RemoveParticipant(string participant, string training)
        {
            if (!trainings.ContainsKey(training)) return false;

            return trainings[training].Remove(participant);
        }
    
        public void DisplayAllParticipants()
        {
            HashSet<string> names = new HashSet<string>();

            foreach(HashSet<string> participants in trainings.Values)
            {
                names.UnionWith(participants);
            }

            foreach(string name in names)
            {
                Console.WriteLine(name);
            }
        }

        public void DisplayCommonParticipants(string training1, string training2)
        {
            if (!trainings.ContainsKey(training1) || !trainings.ContainsKey(training2)) return;

            foreach(string name in trainings[training1].Intersect(trainings[training2]))
            {
                Console.WriteLine(name);
            }
        }

        public void DisplayCommonParticipants()
        {
            HashSet<string> names = new HashSet<string>();

            foreach(HashSet<string> participants in trainings.Values)
            {
                if(names.Count == 0)
                {
                    names.UnionWith(participants);
                }
                else
                {
                    names.IntersectWith(participants);
                }
            }

            foreach(string name in names)
            {
                Console.WriteLine(name);
            }
        }

        public void DisplayParticipantCounts()
        {
            foreach(var training in trainings)
            {
                Console.WriteLine($"{training.Key}: {training.Value.Count}");
            }
        }
    }
}
