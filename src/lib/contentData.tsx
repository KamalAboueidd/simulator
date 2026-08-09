import { ContentGeneratorArgs } from './content/types';
import { getEngineContent } from './content/engineContent';
import { getExecutionContent } from './content/executionContent';
import { getAsyncContent } from './content/asyncContent';
import { getPatternsContent } from './content/patternsContent';
import { getDataStructuresContent } from './content/dataStructuresContent';
import { getInterviewContent } from './content/interviewContent';

export const getContentMap = (args: Omit<ContentGeneratorArgs, 'imgBase'>) => {
  const fullArgs: ContentGeneratorArgs = {
    ...args,
    imgBase: 'https://raw.githubusercontent.com/KamalAboueidd/Java-Script_Mastry/main/',
  };

  return {
    ...getEngineContent(fullArgs),
    ...getExecutionContent(fullArgs),
    ...getAsyncContent(fullArgs),
    ...getPatternsContent(fullArgs),
    ...getDataStructuresContent(fullArgs),
    ...getInterviewContent(fullArgs),
  };
};
