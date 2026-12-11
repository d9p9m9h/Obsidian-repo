# Machine Learning Glossary

<br />

This glossary defines artificial intelligence terms.

> [!IMPORTANT]
>
> #### Do you have questions about this glossary?
>
> See our [FAQ](https://developers.google.com/machine-learning/glossary/faq.md.txt).


## A

<br />


## ablation

<br />

A technique for evaluating the importance of a [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature)
or component by temporarily *removing* it from a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model). You then
retrain the model without that feature or component, and if the retrained model
performs significantly worse, then the removed feature or component was
likely important.

For example, suppose you train a
[**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model)
on 10 features and achieve 88% [**precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision) on the
[**test set**](https://developers.google.com/machine-learning/glossary.md.txt#test_set). To check the [**importance**](https://developers.google.com/machine-learning/glossary.md.txt#variable-importances)
of the first feature, you can retrain the model using only the nine other
features. If the retrained model performs significantly worse (for instance,
55% precision), then the removed feature was probably important. Conversely,
if the retrained model performs equally well, then that feature was probably
not that important.

Ablation can also help determine the importance of:

- Larger components, such as an entire subsystem of a larger ML system
- Processes or techniques, such as a data preprocessing step

In both cases, you would observe how the system's performance changes (or
doesn't change) after you've removed the component.


## A/B testing

<br />

A statistical way of comparing two (or more) techniques---the *A*
and the *B* . Typically, the *A* is an existing technique, and the
*B* is a new technique.
A/B testing not only determines which technique performs better
but also whether the difference is statistically significant.

A/B testing usually compares a single [**metric**](https://developers.google.com/machine-learning/glossary.md.txt#metric) on two techniques;
for example, how does model [**accuracy**](https://developers.google.com/machine-learning/glossary.md.txt#accuracy) compare for two
techniques? However, A/B testing can also compare any finite number of
metrics.


## accelerator chip

#GoogleCloud

<br />

A category of specialized hardware components designed to perform key
computations needed for deep learning algorithms.

Accelerator chips (or just **accelerators**, for short) can significantly
increase the speed and efficiency of training and inference tasks
compared to a general-purpose CPU. They are ideal for training
neural networks and similar computationally intensive tasks.

Examples of accelerator chips include:

- Google's Tensor Processing Units ([**TPUs**](https://developers.google.com/machine-learning/glossary.md.txt#TPU)) with dedicated hardware for deep learning.
- NVIDIA's GPUs which, though initially designed for graphics processing, are designed to enable parallel processing, which can significantly increase processing speed.


## accuracy

#fundamentals #Metric

<br />

The number of correct classification [**predictions**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) divided
by the total number of predictions. That is:
$$\\text{Accuracy} = \\frac{\\text{correct predictions}} {\\text{correct predictions + incorrect predictions }}$$

For example, a model that made 40 correct predictions and 10 incorrect
predictions would have an accuracy of:
$$\\text{Accuracy} = \\frac{\\text{40}} {\\text{40 + 10}} = \\text{80%}$$

[**Binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification) provides specific names
for the different categories of *correct predictions* and
*incorrect predictions*. So, the accuracy formula for binary classification
is as follows:
$$\\text{Accuracy} = \\frac{\\text{TP} + \\text{TN}} {\\text{TP} + \\text{TN} + \\text{FP} + \\text{FN}}$$

where:

- TP is the number of [**true positives**](https://developers.google.com/machine-learning/glossary.md.txt#TP) (correct predictions).
- TN is the number of [**true negatives**](https://developers.google.com/machine-learning/glossary.md.txt#TN) (correct predictions).
- FP is the number of [**false positives**](https://developers.google.com/machine-learning/glossary.md.txt#FP) (incorrect predictions).
- FN is the number of [**false negatives**](https://developers.google.com/machine-learning/glossary.md.txt#FN) (incorrect predictions).

Compare and contrast accuracy with
[**precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision) and
[**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall).

#### Click the icon for details about accuracy and class-imbalanced datasets.


Although a valuable metric for some situations, accuracy is highly
misleading for others. Notably, accuracy is usually a poor metric
for evaluating classification models that process
[**class-imbalanced datasets**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set).


For example, suppose snow falls only 25 days per century in a certain
subtropical city. Since days without snow (the negative class) vastly
outnumber days with snow (the positive class), the snow dataset for
this city is class-imbalanced.
Imagine a [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification)
model that is supposed to predict either snow or no snow each day but
simply predicts "no snow" every day.
This model is highly accurate but has no predictive power.
The following table summarizes the results for a century of predictions:

| Category | Number |
|---|---|
| TP | 0 |
| TN | 36499 |
| FP | 0 |
| FN | 25 |

The accuracy of this model is therefore:

```
accuracy = (TP + TN) / (TP + TN + FP + FN)
accuracy = (0 + 36499) / (0 + 36499 + 0 + 25) = 0.9993 = 99.93%
```

Although 99.93% accuracy seems like a very impressive percentage, the model
actually has no predictive power.


[**Precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision) and
[**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall) are usually more useful metrics
than **accuracy** for evaluating models trained on class-imbalanced datasets.

*** ** * ** ***

See [Classification: Accuracy, recall, precision and related
metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
in Machine Learning Crash Course for more information.


## act

#agent

<br />

A stage in the [**agentic loop**](https://developers.google.com/machine-learning/glossary.md.txt#agentic-loop) in which the
agent executes the action chosen during the [**reason**](https://developers.google.com/machine-learning/glossary.md.txt#reason)
stage. For example, the act stage could send an API request.


## action

#agent

<br />

In [**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning),
the mechanism by which the [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent)
transitions between [**states**](https://developers.google.com/machine-learning/glossary.md.txt#state) of the
[**environment**](https://developers.google.com/machine-learning/glossary.md.txt#environment). The agent chooses the action by using a
[**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy).


## action space

#agent

<br />

The set of resources an [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent) can use to perform a task.
Action space might include the tools and APIs that the agent
can invoke and the permissions the agent holds.
In general, the action space should be just big enough for the agent
to perform the task. If the action space is too small, the agent might
have insufficient resources to perform the task. If the action space is
too large, the agent tends to become more error prone.


## activation function

#fundamentals

<br />

A function that enables [**neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) to learn
[**nonlinear**](https://developers.google.com/machine-learning/glossary.md.txt#nonlinear) (complex) relationships between features
and the label.

Popular activation functions include:

- [**ReLU**](https://developers.google.com/machine-learning/glossary.md.txt#ReLU)
- [**Sigmoid**](https://developers.google.com/machine-learning/glossary.md.txt#sigmoid-function)

The plots of activation functions are never single straight lines.
For example, the plot of the ReLU activation function consists of
two straight lines:


![A cartesian plot of two lines. The first line has a constant
y value of 0, running along the x-axis from -infinity,0 to 0,-0.
The second line starts at 0,0. This line has a slope of +1, so
it runs from 0,0 to +infinity,+infinity.](https://developers.google.com/static/machine-learning/glossary/images/relu.svg)

A plot of the sigmoid activation function looks as follows:


![A two-dimensional curved plot with x values spanning the domain
-infinity to +positive, while y values span the range almost 0 to
almost 1. When x is 0, y is 0.5. The slope of the curve is always
positive, with the highest slope at 0,0.5 and gradually decreasing
slopes as the absolute value of x increases.](https://developers.google.com/static/machine-learning/glossary/images/sigmoid.svg)

#### Click the icon to see an example.

In a neural network, activation functions manipulate the
[weighted sum](https://developers.google.com/machine-learning/glossary.md.txt#weighted_sum) of all the inputs to a
[neuron](https://developers.google.com/machine-learning/glossary.md.txt#neuron). To calculate a weighted sum, the neuron adds up
the products of the relevant values and weights. For example, suppose the
relevant input to a neuron consists of the following:

|---|---|
| input value | input weight |
| 2 | -1.3 |
| -1 | 0.6 |
| 3 | 0.4 |

The weighted sum is therefore:

```
weighted sum = (2)(-1.3) + (-1)(0.6) + (3)(0.4) = -2.0
```
Suppose the designer of this neural network chooses the [**sigmoid function**](https://developers.google.com/machine-learning/glossary.md.txt#sigmoid-function) to be the activation function. In that case, the neuron calculates the sigmoid of -2.0, which is approximately 0.12. Therefore, the neuron passes 0.12 (rather than -2.0) to the next layer in the neural network. The following figure illustrates the relevant part of the process:


![An input layer with three features passing three feature values and
three weights to a neuron in a hidden layer. The hidden layer
calculates the raw value (-2.0), and then passes the raw value to
the activation function. The activation function calculates the
sigmoid of the raw value and passes the result (0.12) to the next
layer of the neural network.](https://developers.google.com/static/machine-learning/glossary/images/ActivationFunction_sigmoid.png)

*** ** * ** ***

See [Neural networks: Activation
functions](https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions)
in Machine Learning Crash Course for more information.


## active learning

<br />

A [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) approach in which the
algorithm *chooses* some of the data it learns from. Active learning
is particularly valuable when [**labeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#labeled_example)
are scarce or expensive to obtain. Instead of blindly seeking a diverse
range of labeled examples, an active learning algorithm selectively seeks
the particular range of examples it needs for learning.


## AdaGrad

<br />

A sophisticated gradient descent algorithm that rescales the
gradients of each [**parameter**](https://developers.google.com/machine-learning/glossary.md.txt#parameter), effectively giving each parameter
an independent [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate). For a full explanation, see
[Adaptive Subgradient Methods for Online Learning and Stochastic
Optimization](https://www.jmlr.org/papers/volume12/duchi11a/duchi11a.pdf).


## adaptation

#generativeAI

<br />

Synonym for tuning or [**fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning).


## agent

#generativeAI #agent

<br />

Software that can reason about user inputs in order
to plan and execute actions on behalf of the user.

In [**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning),
an agent is the entity that uses a
[**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy) to maximize the expected [**return**](https://developers.google.com/machine-learning/glossary.md.txt#return) gained from
transitioning between [**states**](https://developers.google.com/machine-learning/glossary.md.txt#state) of the
[**environment**](https://developers.google.com/machine-learning/glossary.md.txt#environment).


## agentic

#generativeAI #agent

<br />

The adjective form of [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent). Agentic refers to the qualities
that agents possess (such as autonomy).


## agentic loop

#agent

<br />

A cycle that an agent iterates through until a
[**termination condition**](https://developers.google.com/machine-learning/glossary.md.txt#termination_condition) is met. The cycle
typically consists of the following four stages:

1. [**Observe**](https://developers.google.com/machine-learning/glossary.md.txt#observe)
2. [**Reason**](https://developers.google.com/machine-learning/glossary.md.txt#reason)
3. [**Act**](https://developers.google.com/machine-learning/glossary.md.txt#act)
4. [**Feedback**](https://developers.google.com/machine-learning/glossary.md.txt#feedback)


## agentic workflow

#generativeAI #agent

<br />

A dynamic process in which an [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent) autonomously plans and
executes actions to achieve a goal. The process may involve reasoning,
invoking external tools, and self-correcting its plan.


## agent orchestration

#agent

<br />

The centralized management and routing of tasks across multiple
[**sub-agents**](https://developers.google.com/machine-learning/glossary.md.txt#sub-agent) or LLM calls. Agent orchestration
breaks down complex tasks into smaller sub-tasks and assigns them
to the most capable sub-agents.


## agglomerative clustering

#clustering

<br />

See [**hierarchical clustering**](https://developers.google.com/machine-learning/glossary.md.txt#hierarchical_clustering).


## AI slop

#generativeAI

<br />

Output from a [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI) system that favors
quantity over quality. For example, a web page with AI slop is filled
with cheaply produced, AI-generated, low-quality content.


## anomaly detection

<br />

The process of identifying [**outliers**](https://developers.google.com/machine-learning/glossary.md.txt#outliers). For example, if the mean
for a certain [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) is 100 with a standard deviation of 10,
then anomaly detection should flag a value of 200 as suspicious.


## AR

<br />

Abbreviation for [**augmented reality**](https://developers.google.com/machine-learning/glossary.md.txt#augmented_reality).


## area under the PR curve

#Metric

<br />

See [**PR AUC (Area under the PR Curve)**](https://developers.google.com/machine-learning/glossary.md.txt#PR_AUC).


## area under the ROC curve

#Metric

<br />

See [**AUC (Area under the ROC curve)**](https://developers.google.com/machine-learning/glossary.md.txt#AUC).


## artificial general intelligence

<br />

A non-human mechanism that demonstrates a *broad range* of problem solving,
creativity, and adaptability. For example, a program demonstrating artificial
general intelligence could translate text, compose symphonies, *and* excel at
games that have not yet been invented.


## artificial intelligence

#fundamentals

<br />

A non-human program or [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) that can solve sophisticated tasks.
For example, a program or model that translates text or a program or model that
identifies diseases from radiologic images both exhibit artificial intelligence.

Formally, [**machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#machine_learning) is a sub-field of artificial
intelligence. However, in recent years, some organizations have begun using the
terms *artificial intelligence* and *machine learning* interchangeably.


## attention

<br />

A mechanism used in a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) that indicates
the importance of a particular word or part of a word. Attention compresses
the amount of information a model needs to predict the next token/word.
A typical attention mechanism might consist of a
[**weighted sum**](https://developers.google.com/machine-learning/glossary.md.txt#weighted_sum) over a set of inputs, where the
[**weight**](https://developers.google.com/machine-learning/glossary.md.txt#weight) for each input is computed by another part of the
neural network.

Refer also to [**self-attention**](https://developers.google.com/machine-learning/glossary.md.txt#self-attention) and
[**multi-head self-attention**](https://developers.google.com/machine-learning/glossary.md.txt#multi-head-self-attention), which are the
building blocks of [**Transformers**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer).

See [LLMs: What's a large language
model?](https://developers.google.com/machine-learning/crash-course/llm/transformers)
in Machine Learning Crash Course for more information about self-attention.


## attribute

#responsible

<br />

Synonym for [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature).

In machine learning fairness, attributes often refer to
characteristics pertaining to individuals.


## attribute sampling

#df

<br />

A tactic for training a [**decision forest**](https://developers.google.com/machine-learning/glossary.md.txt#decision-forest) in which each
[**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree) considers only a random subset of possible
[**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) when learning the [**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition).
Generally, a different subset of features is sampled for each
[**node**](https://developers.google.com/machine-learning/glossary.md.txt#node-decision-tree). In contrast, when training a decision tree
without attribute sampling, all possible features are considered for each node.


## AUC (Area under the ROC curve)

#fundamentals #Metric

<br />

A number between 0.0 and 1.0 representing a
[**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification) model's
ability to separate [**positive classes**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class) from
[**negative classes**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class).
The closer the AUC is to 1.0, the better the model's ability to separate
classes from each other.

For example, the following illustration shows a
[**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model) that separates positive
classes (green ovals) from negative classes (purple rectangles) perfectly.
This unrealistically perfect model has an AUC of 1.0:


![A number line with 8 positive examples on one side and
9 negative examples on the other side.](https://developers.google.com/static/machine-learning/glossary/images/AUCIdealClassSeparation.png)

Conversely, the following illustration shows the results for a
[**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model) that generated random
results. This model has an AUC of 0.5:


![A number line with 6 positive examples and 6 negative examples.
The sequence of examples is positive, negative,
positive, negative, positive, negative, positive, negative, positive
negative, positive, negative.](https://developers.google.com/static/machine-learning/glossary/images/AUCSetupPNPNPN.png)

Yes, the preceding model has an AUC of 0.5, not 0.0.

Most models are somewhere between the two extremes. For instance, the
following model separates positives from negatives somewhat, and therefore
has an AUC somewhere between 0.5 and 1.0:


![A number line with 6 positive examples and 6 negative examples.
The sequence of examples is negative, negative, negative, negative,
positive, negative, positive, positive, negative, positive, positive,
positive.](https://developers.google.com/static/machine-learning/glossary/images/AUCSetupTypical.png)

AUC ignores any value you set for
[**classification threshold**](https://developers.google.com/machine-learning/glossary.md.txt#classification-threshold). Instead, AUC
considers *all* possible classification thresholds.

#### Click the icon to learn about the relationship between AUC and ROC curves.

AUC represents the *area* under an
[**ROC curve**](https://developers.google.com/machine-learning/glossary.md.txt#ROC).
For example,
the ROC curve for a model that perfectly separates positives from
negatives looks as follows:


![Cartesian plot. x-axis is false positive rate; y-axis
is true positive rate. Graph starts at 0,0 and goes straight up
to 0,1 and then straight to the right ending at 1,1.](https://developers.google.com/static/machine-learning/glossary/images/AUC1_0.png)

AUC is the area of the gray region in the preceding illustration.
In this unusual case, the area is simply the length of the gray region
(1.0) multiplied by the width of the gray region (1.0). So, the product
of 1.0 and 1.0 yields an AUC of exactly 1.0, which is the highest possible
AUC score.

Conversely, the ROC curve for a
[**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model) that can't
separate classes at all is as follows. The area of this gray region is 0.5.


![Cartesian plot. x-axis is false positive rate; y-axis is true
positive rate. Graph starts at 0,0 and goes diagonally to 1,1.](https://developers.google.com/static/machine-learning/glossary/images/AUC0_5.png)

A more typical ROC curve looks approximately like the following:


![Cartesian plot. x-axis is false positive rate; y-axis is true
positive rate. Graph starts at 0,0 and takes an irregular arc
to 1,0.](https://developers.google.com/static/machine-learning/glossary/images/ROCTypicalGraph.png)


It would be painstaking to calculate the area under this curve manually,
which is why a program typically calculates most AUC values.

*** ** * ** ***

#### Click the icon for a more formal definition of AUC.


AUC is the probability that a
[**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model) will be more
confident that a randomly chosen positive example is actually positive than
that a randomly chosen negative example is positive.

*** ** * ** ***

See [Classification: ROC and
AUC](https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc)
in Machine Learning Crash Course for more information.


## augmented reality

<br />

A technology that superimposes a computer-generated image on a user's view of
the real world, thus providing a composite view.


## autoencoder

<br />

A system that learns to extract the most important information from the
input. Autoencoders are a combination of an [**encoder**](https://developers.google.com/machine-learning/glossary.md.txt#encoder) and
[**decoder**](https://developers.google.com/machine-learning/glossary.md.txt#decoder). Autoencoders rely on the following two-step process:

1. The encoder maps the input to a (typically) lossy lower-dimensional (intermediate) format.
2. The decoder builds a lossy version of the original input by mapping the lower-dimensional format to the original higher-dimensional input format.

Autoencoders are trained end-to-end by having the decoder attempt to
reconstruct the original input from the encoder's intermediate format
as closely as possible. Because the intermediate format is smaller
(lower-dimensional) than the original format, the autoencoder is forced
to learn what information in the input is essential, and the output won't
be perfectly identical to the input.

For example:

- If the input data is a graphic, the non-exact copy would be similar to the original graphic, but somewhat modified. Perhaps the non-exact copy removes noise from the original graphic or fills in some missing pixels.
- If the input data is text, an autoencoder would generate new text that mimics (but is not identical to) the original text.

See also [**variational autoencoders**](https://developers.google.com/machine-learning/glossary.md.txt#variational-autoencoder).


## automatic evaluation

#generativeAI

<br />

Using software to judge the quality of a model's output.

When model output is relatively straightforward, a script or program can
compare the model's output to a [**golden response**](https://developers.google.com/machine-learning/glossary.md.txt#golden-response).
This type of automatic evaluation is sometimes called
**programmatic evaluation** . Metrics such as [**ROUGE**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE) or
[**BLEU**](https://developers.google.com/machine-learning/glossary.md.txt#BLEU) are often useful for programmatic evaluation.

When model output is complex or has
[**no one right answer**](https://developers.google.com/machine-learning/glossary.md.txt#no-one-right-answer), a separate ML program called an
[**autorater**](https://developers.google.com/machine-learning/glossary.md.txt#autorater-evaluation) sometimes performs the automatic
evaluation.

Contrast with [**human evaluation**](https://developers.google.com/machine-learning/glossary.md.txt#human-evaluation).


## automation bias

#responsible

<br />

When a human decision maker favors recommendations made by an automated
decision-making system over information made without automation, even
when the automated decision-making system makes errors.

See [Fairness: Types of
bias](https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias)
in Machine Learning Crash Course for more information.


## AutoML

<br />

Any automated process for building [**machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#machine_learning)
[**models**](https://developers.google.com/machine-learning/glossary.md.txt#model). AutoML can automatically do tasks such as the following:

- Search for the most appropriate model.
- Tune [**hyperparameters**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter).
- Prepare data (including performing [**feature engineering**](https://developers.google.com/machine-learning/glossary.md.txt#feature_engineering)).
- Deploy the resulting model.

AutoML is useful for data scientists because it can save them time and
effort in developing machine learning pipelines and improve prediction
accuracy. It is also useful to non-experts, by making complicated
machine learning tasks more accessible to them.

See [Automated Machine
Learning (AutoML)](https://developers.google.com/machine-learning/crash-course/automl)
in Machine Learning Crash Course for more information.


## autonomous agent

#agent

<br />

An agent that works towards a complex goal by planning, acting, and
adapting *without* continuous human intervention.


## autorater evaluation

#generativeAI A hybrid mechanism for judging the quality of a [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI) model's output that combines [**human evaluation**](https://developers.google.com/machine-learning/glossary.md.txt#human-evaluation) with [**automatic evaluation**](https://developers.google.com/machine-learning/glossary.md.txt#automatic-evaluation). An autorater is an ML model trained on data created by [**human evaluation**](https://developers.google.com/machine-learning/glossary.md.txt#human-evaluation). Ideally, an autorater learns to mimic a human evaluator.

<br />

Prebuilt autoraters are available, but the best autoraters are
fine-tuned specifically to the task you are evaluating.

> [!NOTE]
> **Note:** A running autorater is a fully automated process; humans "only" provide data that helps *train* an autorater.


## auto-regressive model

#generativeAI

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) that infers a prediction based on its own previous
predictions. For example, auto-regressive language models predict the next
[**token**](https://developers.google.com/machine-learning/glossary.md.txt#token) based on the previously predicted tokens.
All [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#transformer)-based
[**large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) are auto-regressive.

In contrast, [**GAN**](https://developers.google.com/machine-learning/glossary.md.txt#GAN)-based image models are usually not auto-regressive
since they generate an image in a single forward-pass and not iteratively in
steps. However, certain image generation models *are* auto-regressive because
they generate an image in steps.


## auxiliary loss

<br />

A [**loss function**](https://developers.google.com/machine-learning/glossary.md.txt#loss-function)---used in conjunction with a
[**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural-network) [**model's**](https://developers.google.com/machine-learning/glossary.md.txt#model) main
loss function---that helps accelerate [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) during the
early iterations when weights are randomly initialized.

Auxiliary loss functions push effective [**gradients**](https://developers.google.com/machine-learning/glossary.md.txt#gradient)
to the earlier [**layers**](https://developers.google.com/machine-learning/glossary.md.txt#layer). This facilitates
[**convergence**](https://developers.google.com/machine-learning/glossary.md.txt#convergence) during [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training)
by combating the [**vanishing gradient problem**](https://developers.google.com/machine-learning/glossary.md.txt#vanishing_gradient_problem).


## average precision at k

#Metric

<br />

A metric for summarizing a model's performance on a single prompt that
generates ranked results, such as a numbered list of book recommendations.
Average precision at *k* is, well, the average of the
[**precision at k**](https://developers.google.com/machine-learning/glossary.md.txt#precision-at-k) values for each *relevant* result.
The formula for average precision at *k* is therefore:

\\\[{\\text{average precision at k}} = \\frac{1}{n}
\\sum_{i=1}\^n {\\text{precision at k for each relevant item} } \\\]

where:

- \\(n\\) is the number of relevant items in the list.

Contrast with [**recall at k**](https://developers.google.com/machine-learning/glossary.md.txt#recall-at-k).

> [!NOTE]
> **Note:** Average precision at *k* evaluates the output for a *single* prompt. Use [**mean average precision at k**](https://developers.google.com/machine-learning/glossary.md.txt#mean-average-precision-at-k) to evaluate the quality of a model's output across many different prompts.

> [!NOTE]
> **Note:** Some people abbreviate **average precision at k** to simply **average precision**.

#### Click the icon for an example

Suppose a [large language model](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model)
is given the following query:

```
List the 6 funniest movies of all time in order.
```

And the large language model returns the following list:

1. The General
2. Mean Girls
3. Platoon
4. Bridesmaids
5. Citizen Kane
6. This is Spinal Tap

Four of the movies in the returned list are very funny (that is, they are relevant) but two movies are dramas (not relevant). The following table details the results:

| Position | Movie | Relevant? | Precision at k |
|---|---|---|---|
| 1 | The General | Yes | 1.0 |
| 2 | Mean Girls | Yes | 1.0 |
| 3 | Platoon | No | not relevant |
| 4 | Bridesmaids | Yes | 0.75 |
| 5 | Citizen Kane | No | not relevant |
| 6 | This is Spinal Tap | Yes | 0.67 |

The number of relevant results is 4. Therefore, you can calculate
the average precision at 6 as follows:
$${\\text{average precision at 6}} = \\frac{1}{4} {\\text{(1.0 + 1.0 + 0.75 + 0.67)} } $$ $${\\text{average precision at 6}} = {\\text{\~0.85} } $$

*** ** * ** ***


## axis-aligned condition

#df

<br />

In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), a [**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition)
that involves only a single [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature). For example, if `area`
is a feature, then the following is an axis-aligned condition:

```
area > 200
```

Contrast with [**oblique condition**](https://developers.google.com/machine-learning/glossary.md.txt#oblique-condition).


## B

<br />


## backpropagation

#fundamentals

<br />

The algorithm that implements
[**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent) in
[**neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network).

Training a neural network involves many [**iterations**](https://developers.google.com/machine-learning/glossary.md.txt#iteration)
of the following two-pass cycle:

1. During the **forward pass** , the system processes a [**batch**](https://developers.google.com/machine-learning/glossary.md.txt#batch) of [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) to yield prediction(s). The system compares each prediction to each [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label) value. The difference between the prediction and the label value is the [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss) for that example. The system aggregates the losses for all the examples to compute the total loss for the current batch.
2. During the **backward pass** (backpropagation), the system reduces loss by adjusting the weights of all the [**neurons**](https://developers.google.com/machine-learning/glossary.md.txt#neuron) in all the [**hidden layer(s)**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer).

Neural networks often contain many neurons across many hidden layers.
Each of those neurons contribute to the overall loss in different ways.
Backpropagation determines whether to increase or decrease the weights
applied to particular neurons.

The [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate) is a multiplier that controls the
degree to which each backward pass increases or decreases each weight.
A large learning rate will increase or decrease each weight more than a
small learning rate.

In calculus terms, backpropagation implements the
[**chain rule**](https://www.khanacademy.org/math/ap-calculus-ab/ab-differentiation-2-new/ab-3-1a/v/chain-rule-introduction).
from calculus. That is, backpropagation calculates the
[**partial derivative**](https://developers.google.com/machine-learning/glossary.md.txt#partial_derivative) of the error with
respect to each parameter.

Years ago, ML practitioners had to write code to implement backpropagation.
Modern ML APIs like Keras now implement backpropagation for you. Phew!

See [Neural networks](https://developers.google.com/machine-learning/crash-course/neural-networks.md.txt)
in Machine Learning Crash Course for more information.


## bagging

#df

<br />

A method to [**train**](https://developers.google.com/machine-learning/glossary.md.txt#training) an [**ensemble**](https://developers.google.com/machine-learning/glossary.md.txt#ensemble) where each
constituent [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) trains on a random subset of training
examples [**sampled with replacement**](https://developers.google.com/machine-learning/glossary.md.txt#sampling-with-replacement).
For example, a [**random forest**](https://developers.google.com/machine-learning/glossary.md.txt#random-forest) is a collection of
[**decision trees**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree) trained with bagging.

The term **bagging** is short for **b** ootstrap **agg** regat**ing**.

See [Random forests](https://developers.google.com/machine-learning/decision-forests/random-forests.md.txt)
in the Decision Forests course for more information.


## bag of words

<br />

A representation of the words in a phrase or passage,
irrespective of order. For example, bag of words represents the
following three phrases identically:

- the dog jumps
- jumps the dog
- dog jumps the

Each word is mapped to an index in a [**sparse vector**](https://developers.google.com/machine-learning/glossary.md.txt#sparse_vector), where
the vector has an index for every word in the vocabulary. For example,
the phrase *the dog jumps* is mapped into a feature vector with non-zero
values at the three indexes corresponding to the words *the* , *dog* , and
*jumps*. The non-zero value can be any of the following:

- A 1 to indicate the presence of a word.
- A count of the number of times a word appears in the bag. For example, if the phrase were *the maroon dog is a dog with maroon fur* , then both *maroon* and *dog* would be represented as 2, while the other words would be represented as 1.
- Some other value, such as the logarithm of the count of the number of times a word appears in the bag.


## baseline

#Metric

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) used as a reference point for comparing how well another
model (typically, a more complex one) is performing. For example, a
[**logistic regression model**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression) might serve as a
good baseline for a [**deep model**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model).

For a particular problem, the baseline helps model developers quantify
the minimal expected performance that a new model must achieve for the new
model to be useful.


## base model

#generativeAI

<br />

A [**pre-trained model**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model) that can serve as the starting
point for [**fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning) to address specific tasks or
applications.

See also [**pre-trained model**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model)
and [**foundation model**](https://developers.google.com/machine-learning/glossary.md.txt#foundation-model).


## batch

#fundamentals

<br />

The set of [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) used in one training
[**iteration**](https://developers.google.com/machine-learning/glossary.md.txt#iteration).
The [**batch size**](https://developers.google.com/machine-learning/glossary.md.txt#batch_size) determines the number of examples in a
batch.

See [**epoch**](https://developers.google.com/machine-learning/glossary.md.txt#epoch) for an explanation of how a batch relates to
an epoch.

See [Linear regression:
Hyperparameters](https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters)
in Machine Learning Crash Course for more information.


## batch inference

#GoogleCloud

<br />

The process of [**inferring**](https://developers.google.com/machine-learning/glossary.md.txt#inference) predictions on multiple
[**unlabeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example) divided into smaller
subsets ("batches").

Batch inference can take advantage of the parallelization features of
[**accelerator chips**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip). That is, multiple accelerators
can simultaneously infer predictions on different batches of unlabeled
examples, dramatically increasing the number of inferences per second.

See [Production ML systems: Static versus dynamic
inference](https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference)
in Machine Learning Crash Course for more information.


## batch normalization

<br />

[**Normalizing**](https://developers.google.com/machine-learning/glossary.md.txt#normalization) the input or output of the
[**activation functions**](https://developers.google.com/machine-learning/glossary.md.txt#activation_function) in a
[**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer). Batch normalization can
provide the following benefits:

- Make [**neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) more stable by protecting against [**outlier**](https://developers.google.com/machine-learning/glossary.md.txt#outliers) weights.
- Enable higher [**learning rates**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate), which can speed training.
- Reduce [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting).


## batch size

#fundamentals

<br />

The number of [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) in a [**batch**](https://developers.google.com/machine-learning/glossary.md.txt#batch).
For instance, if the batch size is 100, then the model processes
100 examples per [**iteration**](https://developers.google.com/machine-learning/glossary.md.txt#iteration).

The following are popular batch size strategies:

- [**Stochastic Gradient Descent (SGD)**](https://developers.google.com/machine-learning/glossary.md.txt#SGD), in which the batch size is 1.
- Full batch, in which the batch size is the number of examples in the entire [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set). For instance, if the training set contains a million examples, then the batch size would be a million examples. Full batch is usually an inefficient strategy.
- [**mini-batch**](https://developers.google.com/machine-learning/glossary.md.txt#mini-batch) in which the batch size is usually between 10 and 1000. Mini-batch is usually the most efficient strategy.

See the following for more information:

- [Production ML systems: Static versus dynamic
  inference](https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference) in Machine Learning Crash Course.
- [Deep Learning Tuning
  Playbook](https://developers.google.com/machine-learning/guides/deep-learning-tuning-playbook).


## Bayesian neural network

<br />

A probabilistic [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) that accounts for
uncertainty in [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) and outputs. A standard neural network
regression model typically [**predicts**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) a scalar value;
for example, a standard model predicts a house price
of 853,000. In contrast, a Bayesian neural network predicts a distribution of
values; for example, a Bayesian model predicts a house price of 853,000 with
a standard deviation of 67,200.

A Bayesian neural network relies on
[Bayes' Theorem](https://betterexplained.com/articles/an-intuitive-and-short-explanation-of-bayes-theorem/)
to calculate uncertainties in weights and predictions. A Bayesian neural
network can be useful when it is important to quantify uncertainty, such as in
models related to pharmaceuticals. Bayesian neural networks can also help
prevent [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting).


## Bayesian optimization

<br />

A [**probabilistic regression model**](https://developers.google.com/machine-learning/glossary.md.txt#probabilistic-regression-model)
technique for optimizing computationally expensive
[**objective functions**](https://developers.google.com/machine-learning/glossary.md.txt#objective_function) by instead optimizing a surrogate
that quantifies the uncertainty using a Bayesian learning technique. Since
Bayesian optimization is itself very expensive, it is usually used to optimize
expensive-to-evaluate tasks that have a small number of parameters, such as
selecting [**hyperparameters**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter).


## Bellman equation

<br />

In reinforcement learning, the following identity satisfied by the optimal
[**Q-function**](https://developers.google.com/machine-learning/glossary.md.txt#q-function):

\\\[Q(s, a) = r(s, a) + \\gamma \\mathbb{E}_{s'\|s,a} \\max_{a'} Q(s', a')\\\]

[**Reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning) algorithms apply this
identity to create [**Q-learning**](https://developers.google.com/machine-learning/glossary.md.txt#q-learning) using the following update
rule:

\\\[Q(s,a) \\gets Q(s,a) + \\alpha
\\left\[r(s,a)
+ \\gamma \\displaystyle\\max_{\\substack{a_1}} Q(s',a')
- Q(s,a) \\right\]
\\\]

Beyond reinforcement learning, the Bellman equation has applications to
dynamic programming. See the
[Wikipedia entry for Bellman equation](https://wikipedia.org/wiki/Bellman_equation).


## BERT (Bidirectional Encoder
Representations from Transformers)

<br />

A model architecture for text [**representation**](https://developers.google.com/machine-learning/glossary.md.txt#representation). A trained
BERT model can act as part of a larger model for text classification or
other ML tasks.

BERT has the following characteristics:

- Uses the [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer) architecture, and therefore relies on [**self-attention**](https://developers.google.com/machine-learning/glossary.md.txt#self-attention).
- Uses the [**encoder**](https://developers.google.com/machine-learning/glossary.md.txt#encoder) part of the Transformer. The encoder's job is to produce good text representations, rather than to perform a specific task like classification.
- Is [**bidirectional**](https://developers.google.com/machine-learning/glossary.md.txt#bidirectional).
- Uses [**masking**](https://developers.google.com/machine-learning/glossary.md.txt#masked-language-model) for [**unsupervised training**](https://developers.google.com/machine-learning/glossary.md.txt#unsupervised_machine_learning).

BERT's variants include:

- [ALBERT](https://ai.googleblog.com/2019/12/albert-lite-bert-for-self-supervised.html), which is an acronym for **A** **L** ight **BERT**.
- [LaBSE](https://ai.googleblog.com/2020/08/language-agnostic-bert-sentence.html).

See [Open Sourcing BERT: State-of-the-Art Pre-training for Natural Language
Processing](https://ai.googleblog.com/2018/11/open-sourcing-bert-state-of-art-pre.html)
for an overview of BERT.


## bias (ethics/fairness)

#responsible #fundamentals

<br />


1. Stereotyping, prejudice or favoritism towards some things, people,
or groups over others. These biases can affect collection and
interpretation of data, the design of a system, and how users interact
with a system. Forms of this type of bias include:

- [**automation bias**](https://developers.google.com/machine-learning/glossary.md.txt#automation_bias)
- [**confirmation bias**](https://developers.google.com/machine-learning/glossary.md.txt#confirmation_bias)
- [**experimenter's bias**](https://developers.google.com/machine-learning/glossary.md.txt#confirmation_bias)
- [**group attribution bias**](https://developers.google.com/machine-learning/glossary.md.txt#group_attribution_bias)
- [**implicit bias**](https://developers.google.com/machine-learning/glossary.md.txt#implicit_bias)
- [**in-group bias**](https://developers.google.com/machine-learning/glossary.md.txt#in-group_bias)
- [**out-group homogeneity bias**](https://developers.google.com/machine-learning/glossary.md.txt#out-group_homogeneity_bias)


2. Systematic error introduced by a sampling or reporting procedure.
Forms of this type of bias include:

- [**coverage bias**](https://developers.google.com/machine-learning/glossary.md.txt#selection_bias)
- [**non-response bias**](https://developers.google.com/machine-learning/glossary.md.txt#selection_bias)
- [**participation bias**](https://developers.google.com/machine-learning/glossary.md.txt#participation_bias)
- [**reporting bias**](https://developers.google.com/machine-learning/glossary.md.txt#reporting_bias)
- [**sampling bias**](https://developers.google.com/machine-learning/glossary.md.txt#selection_bias)
- [**selection bias**](https://developers.google.com/machine-learning/glossary.md.txt#selection_bias)

Not to be confused with the [**bias term**](https://developers.google.com/machine-learning/glossary.md.txt#bias) in machine learning models
or [**prediction bias**](https://developers.google.com/machine-learning/glossary.md.txt#prediction_bias).

See [Fairness: Types of
bias](https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias) in
Machine Learning Crash Course for more information.


## bias (math) or bias term

#fundamentals

<br />

An intercept or offset from an origin. Bias is a parameter in
machine learning models, which is symbolized by either of the
following:

- *b*
- *w~0~*

For example, bias is the *b* in the following formula:
$$y' = b + w_1x_1 + w_2x_2 + ... w_nx_n$$

In a simple two-dimensional line, bias just means "y-intercept."
For example, the bias of the line in the following illustration is 2.


![The plot of a line with a slope of 0.5 and a bias (y-intercept) of 2.](https://developers.google.com/static/machine-learning/glossary/images/bias.png)

Bias exists because not all models start from the origin (0,0). For example,
suppose an amusement park costs 2 Euros to enter and an additional
0.5 Euro for every hour a customer stays. Therefore, a model mapping the
total cost has a bias of 2 because the lowest cost is 2 Euros.

Bias is not to be confused with [**bias in ethics and fairness**](https://developers.google.com/machine-learning/glossary.md.txt#bias_ethics)
or [**prediction bias**](https://developers.google.com/machine-learning/glossary.md.txt#prediction_bias).

See [Linear Regression](https://developers.google.com/machine-learning/crash-course/linear-regression.md.txt)
in Machine Learning Crash Course for more information.


## bidirectional

<br />

A term used to describe a system that evaluates the text that both *precedes*
and *follows* a target section of text. In contrast, a
[**unidirectional**](https://developers.google.com/machine-learning/glossary.md.txt#unidirectional) system only
evaluates the text that *precedes* a target section of text.

For example, consider a [**masked language model**](https://developers.google.com/machine-learning/glossary.md.txt#masked-language-model) that
must determine probabilities for the word or words representing the underline in
the following question:
> What is the _____ with you?

A unidirectional language model would have to base its probabilities only
on the context provided by the words "What", "is", and "the". In contrast,
a bidirectional language model could also gain context from "with" and "you",
which might help the model generate better predictions.


## bidirectional language model

<br />

A [**language model**](https://developers.google.com/machine-learning/glossary.md.txt#language-model) that determines the probability that a
given token is present at a given location in an excerpt of text based on
the *preceding* and *following* text.


## bigram

<br />

An [**N-gram**](https://developers.google.com/machine-learning/glossary.md.txt#N-gram) in which N=2.


## binary classification

#fundamentals

<br />

A type of [**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) task that
predicts one of two mutually exclusive classes:

- the [**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class)
- the [**negative class**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class)

For example, the following two machine learning models each perform
binary classification:

- A model that determines whether email messages are *spam* (the positive class) or *not spam* (the negative class).
- A model that evaluates medical symptoms to determine whether a person has a particular disease (the positive class) or doesn't have that disease (the negative class).

Contrast with [**multi-class classification**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class).

See also [**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression) and
[**classification threshold**](https://developers.google.com/machine-learning/glossary.md.txt#classification-threshold).

See [Classification](https://developers.google.com/machine-learning/crash-course/classification.md.txt)
in Machine Learning Crash Course for more information.


## binary condition

#df

<br />

In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), a [**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition)
that has only two possible outcomes, typically *yes* or *no*.
For example, the following is a binary condition:

```
temperature >= 100
```

Contrast with [**non-binary condition**](https://developers.google.com/machine-learning/glossary.md.txt#non-binary-condition).

See [Types of conditions](https://developers.google.com/machine-learning/decision-forests/conditions.md.txt)
in the Decision Forests course for more information.


## binning

<br />

Synonym for [**bucketing**](https://developers.google.com/machine-learning/glossary.md.txt#bucketing).


## black box model

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) whose "reasoning" is impossible or difficult for humans
to understand. That is, although humans can see how [**prompts**](https://developers.google.com/machine-learning/glossary.md.txt#prompt)
affect [**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response), humans can't determine exactly how a black
box model determines the response. In other words, a black box model is lacking
[**interpretability**](https://developers.google.com/machine-learning/glossary.md.txt#interpretability).

Most [**deep models**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model) and
[**large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) are black boxes.


## BLEU (Bilingual Evaluation Understudy)

<br />

A metric between 0.0 and 1.0 for evaluating
[**machine translations**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation), for example, from
Spanish to Japanese.

To calculate a score, BLEU typically compares an ML model's translation
([**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text)) to a human expert's translation
([**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference-text)).
The degree to which [**N-grams**](https://developers.google.com/machine-learning/glossary.md.txt#N-gram) in the generated text and
reference text match determines the BLEU score.

The original paper on this metric is
[BLEU: a Method for Automatic Evaluation of Machine Translation](https://aclanthology.org/P02-1040.pdf).

See also [**BLEURT**](https://developers.google.com/machine-learning/glossary.md.txt#BLEURT).


## BLEURT (Bilingual Evaluation Understudy from Transformers)

<br />

A metric for evaluating [**machine translations**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation)
from one language to another, particularly to and from English.

For translations to and from English, BLEURT aligns more closely to human
ratings than [**BLEU**](https://developers.google.com/machine-learning/glossary.md.txt#BLEU). Unlike BLEU, BLEURT emphasizes semantic
(meaning) similarities and can accommodate paraphrasing.

BLEURT relies on a [**pre-trained**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model) large language model
([**BERT**](https://developers.google.com/machine-learning/glossary.md.txt#BERT) to be exact) that is then [**fine-tuned**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning)
on text from human translators.

The original paper on this metric is
[BLEURT: Learning Robust Metrics for Text Generation](https://arxiv.org/abs/2004.04696).


## Boolean Questions (BoolQ)

#Metric

<br />

A dataset for evaluating an LLM's proficiency in answering yes-or-no questions.
Each of the challenges in the dataset has three components:

- A query
- A passage implying the answer to the query.
- The correct answer, which is either *yes* or *no*.

For example:

- **Query**: Are there any nuclear power plants in Michigan?
- **Passage**: ...three nuclear power plants supply Michigan with about 30% of its electricity.
- **Correct answer**: Yes

Researchers gathered the questions from anonymized, aggregated Google Search
queries and then used Wikipedia pages to ground the information.

For more information, see
[BoolQ: Exploring the Surprising Difficulty of Natural Yes/No Questions](https://arxiv.org/pdf/1905.10044).

BoolQ is a component of the [**SuperGLUE**](https://developers.google.com/machine-learning/glossary.md.txt#SuperGLUE) ensemble.


## BoolQ

#Metric

<br />

Abbreviation for [**Boolean Questions**](https://developers.google.com/machine-learning/glossary.md.txt#Boolean-Questions).


## boosting

<br />

A machine learning technique that iteratively combines a set of simple and not
very accurate [**classification models**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) (referred to
as "weak classifiers") into a classification model with high accuracy
(a "strong classifier") by [**upweighting**](https://developers.google.com/machine-learning/glossary.md.txt#upweighting) the examples that
the model is currently misclassifying.

See [Gradient Boosted Decision
Trees?](https://developers.google.com/machine-learning/decision-forests/intro-to-gbdt)
in the Decision Forests course for more information.


## bounding box

<br />

In an image, the (*x* , *y*) coordinates of a rectangle around an area of
interest, such as the dog in the image below.


![Photograph of a dog sitting on a sofa. A green bounding box
with top-left coordinates of (275, 1271) and bottom-right
coordinates of (2954, 2761) circumscribes the dog's body](https://developers.google.com/static/machine-learning/glossary/images/bounding_box.jpg)


## broadcasting

<br />

Expanding the shape of an operand in a matrix math operation to
[**dimensions**](https://developers.google.com/machine-learning/glossary.md.txt#dimensions) compatible for that operation. For example,
linear algebra requires that the two operands in a matrix addition operation
must have the same dimensions. Consequently, you can't add a matrix of shape
(m, n) to a vector of length n. Broadcasting enables this operation by
virtually expanding the vector of length n to a matrix of shape (m, n) by
replicating the same values down each column.

#### Click the icon for an example.

Given the following definitions of A and B, linear algebra prohibits
A+B because A and B have different dimensions:

```
A = [[7, 10, 4],
     [13, 5, 9]]
B = [2]
```

However, broadcasting enables the operation A+B by virtually expanding
B to:

```
 [[2, 2, 2],
  [2, 2, 2]]
```

Thus, A+B is now a valid operation:

```
[[7, 10, 4],  +  [[2, 2, 2],  =  [[ 9, 12, 6],
 [13, 5, 9]]      [2, 2, 2]]      [15, 7, 11]]
```

*** ** * ** ***

See the following description of
[broadcasting in NumPy](https://docs.scipy.org/doc/numpy-1.15.0/user/basics.broadcasting.html) for more details.


## bucketing

#fundamentals

<br />

Converting a single [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) into multiple binary features
called **buckets** or **bins** ,
typically based on a value range. The chopped feature is typically a
[**continuous feature**](https://developers.google.com/machine-learning/glossary.md.txt#continuous_feature).

For example, instead of representing temperature as a single
continuous floating-point feature, you could chop ranges of temperatures
into discrete buckets, such as:

- \<= 10 degrees Celsius would be the "cold" bucket.
- 11 - 24 degrees Celsius would be the "temperate" bucket.
- \>= 25 degrees Celsius would be the "warm" bucket.

The model will treat every value in the same bucket identically. For
example, the values `13` and `22` are both in the temperate bucket, so the
model treats the two values identically.

#### Click the icon for additional notes.


If you represent temperature as a continuous feature, then the model
treats temperature as a single feature. If you represent temperature
as three buckets, then the model treats each bucket as a separate feature.
That is, a model can learn separate relationships of each bucket to the
[**label**](https://developers.google.com/machine-learning/glossary.md.txt#label). For example, a
[**linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression) model can learn
separate [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) for each bucket.

Increasing the number of buckets makes your model more complicated by
increasing the number of relationships that your model must learn.
For example, the cold, temperate, and warm buckets are essentially
three separate features for your model to train on. If you decide to add
two more buckets--for example, freezing and hot--your model would
now have to train on five separate features.

How do you know how many buckets to create, or what the ranges for each
bucket should be? The answers typically require a fair amount of
experimentation.

*** ** * ** ***

See [Numerical data:
Binning](https://developers.google.com/machine-learning/crash-course/numerical-data/binning)
in Machine Learning Crash Course for more information.


## C

<br />


## calibration layer

<br />

A post-prediction adjustment, typically to account for
[**prediction bias**](https://developers.google.com/machine-learning/glossary.md.txt#prediction_bias). The adjusted predictions and
probabilities should match the distribution of an observed set of labels.


## candidate generation

<br />

The initial set of recommendations chosen by a
[**recommendation system**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system). For example, consider a
bookstore that offers 100,000 titles. The candidate generation phase creates
a much smaller list of suitable books for a particular user, say 500. But even
500 books is way too many to recommend to a user. Subsequent, more expensive,
phases of a recommendation system (such as [**scoring**](https://developers.google.com/machine-learning/glossary.md.txt#scoring) and
[**re-ranking**](https://developers.google.com/machine-learning/glossary.md.txt#re-ranking)) reduce those 500 to a much smaller,
more useful set of recommendations.

See [Candidate generation
overview](https://developers.google.com/machine-learning/recommendation/overview/candidate-generation)
in the Recommendation Systems course for more information.


## candidate sampling

<br />

A training-time optimization that calculates a probability for all the
[**positive**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class) labels, using, for example,
[**softmax**](https://developers.google.com/machine-learning/glossary.md.txt#softmax), but only for a random
sample of negative labels. For instance, given an example labeled
*beagle* and *dog*, candidate sampling computes the predicted probabilities
and corresponding loss terms for:

- *beagle*
- *dog*
- a random subset of the remaining negative classes (for example, *cat* , *lollipop* , *fence*).

The idea is that the
[**negative classes**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class) can learn from less frequent
negative reinforcement as long as
[**positive classes**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class) always get proper positive
reinforcement, and this is indeed observed empirically.

Candidate sampling is more computationally efficient than training algorithms
that compute predictions for *all* negative classes, particularly when the
number of negative classes is very large.


## categorical data

#fundamentals

<br />

[**Features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) having a specific set of possible values. For example,
consider a categorical feature named `traffic-light-state`, which can only
have one of the following three possible values:

- `red`
- `yellow`
- `green`

By representing `traffic-light-state` as a categorical feature,
a model can learn the
differing impacts of `red`, `green`, and `yellow` on driver behavior.

Categorical features are sometimes called
[**discrete features**](https://developers.google.com/machine-learning/glossary.md.txt#discrete_feature).

Contrast with [**numerical data**](https://developers.google.com/machine-learning/glossary.md.txt#numerical_data).

See [Working with categorical
data](https://developers.google.com/machine-learning/crash-course/categorical-data)
in Machine Learning Crash Course for more information.


## causal language model

<br />

Synonym for [**unidirectional language model**](https://developers.google.com/machine-learning/glossary.md.txt#unidirectional-language-model).

See [**bidirectional language model**](https://developers.google.com/machine-learning/glossary.md.txt#bidirectional-language-model) to
contrast different directional approaches in language modeling.


## CB

#Metric

<br />

Abbreviation for [**CommitmentBank**](https://developers.google.com/machine-learning/glossary.md.txt#CommitmentBank).


## centroid

#clustering

<br />

The center of a cluster as determined by a [**k-means**](https://developers.google.com/machine-learning/glossary.md.txt#k-means) or
[**k-median**](https://developers.google.com/machine-learning/glossary.md.txt#k-median) algorithm. For example, if k is 3,
then the k-means or k-median algorithm finds 3 centroids.

See [Clustering algorithms](https://developers.google.com/machine-learning/clustering/clustering-algorithms.md.txt)
in the Clustering course for more information.


## centroid-based clustering

#clustering

<br />

A category of [**clustering**](https://developers.google.com/machine-learning/glossary.md.txt#clustering) algorithms that organizes data
into nonhierarchical clusters. [**k-means**](https://developers.google.com/machine-learning/glossary.md.txt#k-means) is the most widely
used centroid-based clustering algorithm.

Contrast with [**hierarchical clustering**](https://developers.google.com/machine-learning/glossary.md.txt#hierarchical_clustering)
algorithms.

See [Clustering algorithms](https://developers.google.com/machine-learning/clustering/clustering-algorithms.md.txt)
in the Clustering course for more information.


## chain-of-thought prompting

#generativeAI

<br />

A [**prompt engineering**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-engineering) technique that encourages
a [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) (LLM) to explain its
reasoning, step by step. For example, consider the following prompt, paying
particular attention to the second sentence:
> How many g forces would a driver experience in a car that goes from 0 to 60
> miles per hour in 7 seconds? In the answer, show all relevant calculations.

The LLM's [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response) would likely:

- Show a sequence of physics formulas, plugging in the values 0, 60, and 7 in appropriate places.
- Explain why it chose those formulas and what the various variables mean.

Chain-of-thought prompting forces the LLM to perform all the calculations,
which might lead to a more correct answer. In addition, chain-of-thought
prompting enables the user to examine the LLM's steps to determine whether
or not the answer makes sense.


## Character N-gram F-score (ChrF)

#Metric

<br />

A metric to evaluate [**machine translation**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation) models.
Character N-gram F-score determines the degree to which
[**N-grams**](https://developers.google.com/machine-learning/glossary.md.txt#N-gram) in [**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference_text) overlap the
N-grams in an ML model's [**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text).

Character N-gram F-score is similar to metrics in the [**ROUGE**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE)
and [**BLEU**](https://developers.google.com/machine-learning/glossary.md.txt#BLEU) families, except that:

- Character N-gram F-score operates on *character* N-grams.
- ROUGE and BLEU operate on *word* N-grams or [**tokens**](https://developers.google.com/machine-learning/glossary.md.txt#token).


## chat

#generativeAI

<br />

The contents of a back-and-forth dialogue with an ML system, typically a
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model).
The previous interaction in a chat
(what you typed and how the large language model responded) becomes the
context for subsequent parts of the chat.

A **chatbot** is an application of a large language model.


## checkpoint

<br />

Data that captures the state of a model's [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) either
during training or after training is completed. For example, during training,
you can:

1. Stop training, perhaps intentionally or perhaps as the result of certain errors.
2. Capture the checkpoint.
3. Later, reload the checkpoint, possibly on different hardware.
4. Restart training.


## Choice of Plausible Alternatives (COPA)

#Metric

<br />

A dataset for evaluating how well an LLM can identify the better of two
alternative answers to a premise. Each of the challenges in the dataset
consists of three components:

- A premise, which is typically a statement followed by a question
- Two possible answers to the question posed in the premise, one of which is correct and the other incorrect
- The correct answer

For example:

- **Premise:** The man broke his toe. What was the CAUSE of this?
- **Possible answers:**
  1. He got a hole in his sock.
  2. He dropped a hammer on his foot.
- **Correct answer:** 2

COPA is a component of the [**SuperGLUE**](https://developers.google.com/machine-learning/glossary.md.txt#SuperGLUE) ensemble.


## citation precision

<br />

A metric that answers the following question:
> What percentage of the citations in an LLM's response were
> actually correct and supportive?

That is, what percent of the citations contain the exact facts
or relevant information required to verify the claim made in an
LLM's response.

For example, if an LLM response cited 10 documents, but only
7 of those citations were correct and supportive, then the citation
precision would be 0.7.


## citation recall

<br />

A metric that answers the following question:
> What percentage of the source documents the LLM used to compose
> its response are actually cited in the response?

For example, if an LLM relied on 20 documents to compose its response but the
response only cited 11 of them, then the citation recall would be 0.55.


## class

#fundamentals

<br />

A category that a [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label) can belong to.
For example:

- In a [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification) model that detects spam, the two classes might be *spam* and *not spam*.
- In a [**multi-class classification**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class) model that identifies dog breeds, the classes might be *poodle* , *beagle* , *pug*, and so on.

A [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) predicts a class.
In contrast, a [**regression model**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model) predicts a number
rather than a class.

See [Classification](https://developers.google.com/machine-learning/crash-course/classification.md.txt)
in Machine Learning Crash Course for more information.


## class-balanced dataset

<br />

A [**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) containing [**categorical**](https://developers.google.com/machine-learning/glossary.md.txt#categorical_data)
[**labels**](https://developers.google.com/machine-learning/glossary.md.txt#label) in which the number of instances of each category is
approximately equal. For example, consider a botanical dataset whose binary
label can be either *native plant* or *nonnative plant*:

- A dataset with 515 *native plants* and 485 *nonnative plants* is a class-balanced dataset.
- A dataset with 875 *native plants* and 125 *nonnative plants* is a [**class-imbalanced dataset**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set).

A formal dividing line between class-balanced datasets and
[**class-imbalanced datasets**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set) doesn't exist.
The distinction only becomes important when a model trained on a highly
class-imbalanced dataset can't converge. See
[Datasets: imbalanced datasets](https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets.md.txt)
in Machine Learning Crash Course for details.


## classification model

#fundamentals

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) whose prediction is a [**class**](https://developers.google.com/machine-learning/glossary.md.txt#class).
For example, the following are all classification models:

- A model that predicts an input sentence's language (French? Spanish? Italian?).
- A model that predicts tree species (Maple? Oak? Baobab?).
- A model that predicts the positive or negative class for a particular medical condition.

In contrast, [**regression models**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model) predict numbers
rather than classes.

Two common types of classification models are:

- [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification)
- [**multi-class classification**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class)


## classification threshold

#fundamentals

<br />

In a [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification), a
number between 0 and 1 that converts the raw output of a
[**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression) model
into a prediction of either the [**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class)
or the [**negative class**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class).
Note that the classification threshold is a value that a human chooses,
not a value chosen by model training.

A logistic regression model outputs a raw value between 0 and 1. Then:

- If this raw value is *greater than* the classification threshold, then the positive class is predicted.
- If this raw value is *less than* the classification threshold, then the negative class is predicted.

For example, suppose the classification threshold is 0.8. If the raw value
is 0.9, then the model predicts the positive class. If the raw value is
0.7, then the model predicts the negative class.

The choice of classification threshold strongly influences the number of
[**false positives**](https://developers.google.com/machine-learning/glossary.md.txt#FP) and
[**false negatives**](https://developers.google.com/machine-learning/glossary.md.txt#FN).

#### Click the icon for additional notes.


As models or datasets evolve, engineers sometimes also change the
classification threshold. When the classification threshold changes,
positive class predictions can suddenly become negative classes
and vice-versa.


For example, consider a binary classification disease prediction model.
Suppose that when the system runs in the first year:

- The raw value for a particular patient is 0.95.
- The classification threshold is 0.94.

Therefore, the system diagnoses the positive class. (The patient gasps,
"Oh no! I'm sick!")

A year later, perhaps the values now look as follows:

- The raw value for the same patient remains at 0.95.
- The classification threshold changes to 0.97.

Therefore, the system now reclassifies that patient as the negative class.
("Happy day! I'm not sick.") Same patient. Different diagnosis.

*** ** * ** ***

See [Thresholds and the confusion
matrix](https://developers.google.com/machine-learning/crash-course/classification/thresholding)
in Machine Learning Crash Course for more information.


## classifier

#fundamentals

<br />

A casual term for a [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model).


## class-imbalanced dataset

#fundamentals

<br />

A [**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) for a [**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model)
in which the total number of [**labels**](https://developers.google.com/machine-learning/glossary.md.txt#label) of each [**class**](https://developers.google.com/machine-learning/glossary.md.txt#class)
differs significantly. For example, consider a
[**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification) dataset whose two labels
are divided as follows:

- 1,000,000 negative labels
- 10 positive labels

The ratio of negative to positive labels is 100,000 to 1, so this
is a class-imbalanced dataset.

In contrast, the following dataset is
[**class-balanced**](https://developers.google.com/machine-learning/glossary.md.txt#class-balanced-dataset) because the ratio of negative
labels to positive labels is relatively close to 1:

- 517 negative labels
- 483 positive labels

Multi-class datasets can also be class-imbalanced. For example, the following
multi-class classification dataset is also class-imbalanced because one label
has far more examples than the other two:

- 1,000,000 labels with class "green"
- 200 labels with class "purple"
- 350 labels with class "orange"

Training class-imbalanced datasets can present special challenges. See
[Imbalanced datasets](https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets.md.txt)
in Machine Learning Crash Course for details.

See also [**entropy**](https://developers.google.com/machine-learning/glossary.md.txt#entropy), [**majority class**](https://developers.google.com/machine-learning/glossary.md.txt#majority_class),
and [**minority class**](https://developers.google.com/machine-learning/glossary.md.txt#minority_class).


## clipping

#fundamentals

<br />

A technique for handling [**outliers**](https://developers.google.com/machine-learning/glossary.md.txt#outliers) by doing
either or both of the following:

- Reducing [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) values that are greater than a maximum threshold down to that maximum threshold.
- Increasing feature values that are less than a minimum threshold up to that minimum threshold.

For example, suppose that \<0.5% of values for a particular feature fall
outside the range 40--60. In this case, you could do the following:

- Clip all values over 60 (the maximum threshold) to be exactly 60.
- Clip all values under 40 (the minimum threshold) to be exactly 40.

Outliers can damage models, sometimes causing [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight)
to overflow during training. Some outliers can also dramatically spoil
metrics like [**accuracy**](https://developers.google.com/machine-learning/glossary.md.txt#accuracy). Clipping is a common technique to limit
the damage.

[**Gradient clipping**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_clipping) forces
[**gradient**](https://developers.google.com/machine-learning/glossary.md.txt#gradient) values within a designated range during training.

See [Numerical data:
Normalization](https://developers.google.com/machine-learning/crash-course/numerical-data/normalization)
in Machine Learning Crash Course for more information.


## Cloud TPU

#TensorFlow #GoogleCloud

<br />

A specialized hardware accelerator designed to speed up machine
learning workloads on Google Cloud.


## clustering

#clustering

<br />

Grouping related [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example), particularly during
[**unsupervised learning**](https://developers.google.com/machine-learning/glossary.md.txt#unsupervised_machine_learning). Once all the
examples are grouped, a human can optionally supply meaning to each cluster.

Many clustering algorithms exist. For example, the [**k-means**](https://developers.google.com/machine-learning/glossary.md.txt#k-means)
algorithm clusters examples based on their proximity to a
[**centroid**](https://developers.google.com/machine-learning/glossary.md.txt#centroid), as in the following diagram:


![A two-dimensional graph in which the x-axis is labeled tree width,
and the y-axis is labeled tree height. The graph contains two
centroids and several dozen data points. The data points are
categorized based on their proximity. That is, the data points
closest to one centroid are categorized as cluster 1, while those
closest to the other centroid are categorized as cluster 2.](https://developers.google.com/static/machine-learning/glossary/images/Cluster.svg)

A human researcher could then review the clusters and, for example,
label cluster 1 as "dwarf trees" and cluster 2 as "full-size trees."

As another example, consider a clustering algorithm based on an
example's distance from a center point, illustrated as follows:


![Dozens of data points are arranged in concentric circles, almost
like holes around the center of a dart board. The innermost ring
of data points is categorized as cluster 1, the middle ring
is categorized as cluster 2, and the outermost ring as
cluster 3.](https://developers.google.com/static/machine-learning/glossary/images/RingCluster.svg)

See the [Clustering course](https://developers.google.com/machine-learning/clustering.md.txt)
for more information.


## co-adaptation

<br />

An undesirable behavior in which [**neurons**](https://developers.google.com/machine-learning/glossary.md.txt#neuron) predict patterns in
training data by relying almost exclusively on outputs of specific other neurons
instead of relying on the network's behavior as a whole. When the patterns that
cause co-adaptation are not present in validation data, then co-adaptation
causes [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting).
[**Dropout regularization**](https://developers.google.com/machine-learning/glossary.md.txt#dropout_regularization) reduces co-adaptation
because dropout ensures neurons cannot rely solely on specific other neurons.


## collaborative filtering

<br />

Making [**predictions**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) about the interests of one user
based on the interests of many other users. Collaborative filtering
is often used in [**recommendation systems**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system).

See [Collaborative
filtering](https://developers.google.com/machine-learning/recommendation/collaborative/basics)
in the Recommendation Systems course for more information.


## CommitmentBank (CB)

#Metric

<br />

A dataset for evaluating an LLM's proficiency in determining whether
the author of a passage believes a target clause within that passage.
Each entry in the dataset contains:

- A passage
- A target clause within that passage
- A Boolean value indicating whether the passage's author believes the target clause

For example:

- **Passage:** What fun to hear Artemis laugh. She's such a serious child. I didn't know she had a sense of humor.
- **Target clause:** she had a sense of humor
- **Boolean**: True, which means the author believes the target clause

CommitmentBank is a component of the [**SuperGLUE**](https://developers.google.com/machine-learning/glossary.md.txt#SuperGLUE) ensemble.


## compact model

<br />

Any small model designed to run on small devices with limited computational
resources. For example, compact models can run on mobile phones, tablets, or
embedded systems.


## compute

<br />

(Noun) The computational resources used by a model or system, such as
processing power, memory, and storage.

See [**accelerator chips**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip).


## concept drift

<br />

A shift in the relationship between features and the label.
Over time, concept drift reduces a model's quality.

During training, the model learns the relationship between the features and
their labels in the training set. If the labels in the training set are
good proxies for the real-world, then the model *should* make good
real world predictions. However, due to concept drift, the model's
predictions tend to degrade over time.

For example, consider a [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification)
model that predicts whether or not a certain car model is "fuel efficient."
That is, the features could be:

- car weight
- engine compression
- transmission type

while the label is either:

- fuel efficient
- not fuel efficient

However, the concept of "fuel efficient car" keeps
changing. A car model labeled *fuel efficient* in 1994 would almost certainly
be labeled *not fuel efficient* in 2024. A model suffering from concept drift
tends to make less and less useful predictions over time.

Compare and contrast with [**nonstationarity**](https://developers.google.com/machine-learning/glossary.md.txt#nonstationarity).

#### Click the icon for additional notes.


To compensate for concept drift, retrain models faster than the *rate* of
concept drift. For example, if concept drift reduces model precision by a
meaningful margin every two months, then retrain your model more frequently
than every two months.

*** ** * ** ***


## condition

#df In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), any [**node**](https://developers.google.com/machine-learning/glossary.md.txt#node) that performs a test. For example, the following decision tree contains two conditions:

<br />


![A decision tree consisting of two conditions: (x > 0) and
(y > 0).](https://developers.google.com/static/machine-learning/glossary/images/condition.png)

A condition is also called a split or a test.

Contrast condition with [**leaf**](https://developers.google.com/machine-learning/glossary.md.txt#leaf).

See also:

- [**binary condition**](https://developers.google.com/machine-learning/glossary.md.txt#binary-condition)
- [**non-binary condition**](https://developers.google.com/machine-learning/glossary.md.txt#non-binary-condition).
- [**axis-aligned-condition**](https://developers.google.com/machine-learning/glossary.md.txt#axis-aligned-condition)
- [**oblique-condition**](https://developers.google.com/machine-learning/glossary.md.txt#oblique-condition)

See [Types of conditions](https://developers.google.com/machine-learning/decision-forests/conditions.md.txt)
in the Decision Forests course for more information.


## confabulation

<br />

Synonym for [**hallucination**](https://developers.google.com/machine-learning/glossary.md.txt#hallucination).

Confabulation is probably a more technically accurate term than hallucination.
However, hallucination became popular first.


## configuration

<br />

The process of assigning the initial property values used to train a model,
including:

- the model's composing [**layers**](https://developers.google.com/machine-learning/glossary.md.txt#layer)
- the location of the data
- [**hyperparameters**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter) such as:
  - [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate)
  - [**iterations**](https://developers.google.com/machine-learning/glossary.md.txt#iteration)
  - [**optimizer**](https://developers.google.com/machine-learning/glossary.md.txt#optimizer)
  - [**loss function**](https://developers.google.com/machine-learning/glossary.md.txt#loss-function)

In machine learning projects, configuration can be done through a special
configuration file or using configuration libraries such as the following:

- [HParam](https://www.tensorflow.org/tensorboard/hyperparameter_tuning_with_hparams)
- [Gin](https://github.com/google/gin-config)
- [**Fiddle**](https://developers.google.com/machine-learning/glossary.md.txt#fiddle)


## confirmation bias

#responsible

<br />

The tendency to search for, interpret, favor, and recall information in a
way that confirms one's pre-existing beliefs or hypotheses.
Machine learning developers may inadvertently collect or label
data in ways that influence an outcome supporting their existing
beliefs. Confirmation bias is a form of [**implicit bias**](https://developers.google.com/machine-learning/glossary.md.txt#implicit_bias).

**Experimenter's bias** is a form of confirmation bias in which
an experimenter continues training models until a pre-existing
hypothesis is confirmed.


## confusion matrix

#fundamentals

<br />

An NxN table that summarizes the number of correct and incorrect predictions
that a [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) made.
For example, consider the following confusion matrix for a
[**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification) model:

|   | Tumor (predicted) | Non-Tumor (predicted) |
|---|---|---|
| Tumor (ground truth) | 18 (TP) | 1 (FN) |
| Non-Tumor (ground truth) | 6 (FP) | 452 (TN) |

The preceding confusion matrix shows the following:

- Of the 19 predictions in which [**ground truth**](https://developers.google.com/machine-learning/glossary.md.txt#ground_truth) was Tumor, the model correctly classified 18 and incorrectly classified 1.
- Of the 458 predictions in which ground truth was Non-Tumor, the model correctly classified 452 and incorrectly classified 6.

The confusion matrix for a [**multi-class classification**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class)
problem can help you identify patterns of mistakes.
For example, consider the following confusion matrix for a 3-class
multi-class classification model that categorizes three different iris types
(Virginica, Versicolor, and Setosa). When the ground truth was Virginica, the
confusion matrix shows that the model was far more likely to mistakenly
predict Versicolor than Setosa:

|   | Setosa (predicted) | Versicolor (predicted) | Virginica (predicted) |
|---|---|---|---|
| Setosa (ground truth) | 88 | 12 | 0 |
| Versicolor (ground truth) | 6 | 141 | 7 |
| Virginica (ground truth) | 2 | 27 | 109 |

As yet another example, a confusion matrix could reveal that a model trained
to recognize handwritten digits tends to mistakenly predict 9 instead of 4,
or mistakenly predict 1 instead of 7.

Confusion matrixes contain sufficient information to calculate a
variety of performance metrics, including [**precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision)
and [**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall).


## constituency parsing

<br />

Dividing a sentence into smaller grammatical structures ("constituents").
A later part of the ML system, such as a
[**natural language understanding**](https://developers.google.com/machine-learning/glossary.md.txt#natural_language_understanding) model,
can parse the constituents more easily than the original sentence. For example,
consider the following sentence:
> My friend adopted two cats.

A constituency parser can divide this sentence into the following
two constituents:

- *My friend* is a noun phrase.
- *adopted two cats* is a verb phrase.

These constituents can be further subdivided into smaller constituents.
For example, the verb phrase
> adopted two cats

could be further subdivided into:

- *adopted* is a verb.
- *two cats* is another noun phrase.


## contextualized language embedding

#generativeAI

<br />

An [**embedding**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_vector) that comes close to "understanding" words
and phrases in ways that fluent human speakers can. Contextualized language
embeddings can understand complex syntax, semantics, and context.

For example, consider embeddings of the English word *cow* . Older embeddings
such as [word2vec](https://wikipedia.org/wiki/Word2vec) can represent English
words such that the distance in the [**embedding space**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_space)
from *cow* to *bull* is similar to the distance from *ewe* (female sheep) to
*ram* (male sheep) or from *female* to *male* . Contextualized language
embeddings can go a step further by recognizing that English speakers sometimes
casually use the word *cow* to mean either cow or bull.


## context window

#generativeAI

<br />

The number of [**tokens**](https://developers.google.com/machine-learning/glossary.md.txt#token) a model can process in a given
[**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt). The larger the context window, the more information
the model can use to provide coherent and consistent [**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response)
to the prompt.


## continuous feature

#fundamentals

<br />

A floating-point [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) with an infinite range of possible
values, such as temperature or weight.

Contrast with [**discrete feature**](https://developers.google.com/machine-learning/glossary.md.txt#discrete_feature).


## convenience sampling

<br />

Using a dataset not gathered scientifically in order to run quick
experiments. Later on, it's essential to switch to a scientifically gathered
dataset.


## convergence

#fundamentals

<br />

A state reached when [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss) values change very little or
not at all with each [**iteration**](https://developers.google.com/machine-learning/glossary.md.txt#iteration). For example, the following
[**loss curve**](https://developers.google.com/machine-learning/glossary.md.txt#loss_curve) suggests convergence at around 700 iterations:


![Cartesian plot. X-axis is loss. Y-axis is the number of training
iterations. Loss is very high during first few iterations, but
drops sharply. After about 100 iterations, loss is still
descending but far more gradually. After about 700 iterations,
loss stays flat.](https://developers.google.com/static/machine-learning/glossary/images/Convergence.png)

A model **converges** when additional training won't
improve the model.

In [**deep learning**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model), loss values sometimes stay constant or
nearly so for many iterations before finally descending. During a long period
of constant loss values, you may temporarily get a false sense of convergence.

See also [**early stopping**](https://developers.google.com/machine-learning/glossary.md.txt#early_stopping).

See [Model convergence and loss
curves](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent#model_convergence_and_loss_curves)
in Machine Learning Crash Course for more information.


## conversational coding

#generativeAI

<br />

An iterative dialog between you and a generative AI model for the purpose
of creating software. You issue a prompt describing some software. Then,
the model uses that description to generate code. Then, you issue a new
prompt to address the flaws in the previous prompt or in the generated
code, and the model generates updated code. You two keep going back and
forth until the generated software is good enough.

Conversation coding is essentially the original meaning of
[**vibe coding**](https://developers.google.com/machine-learning/glossary.md.txt#vibe-coding).

Contrast with [**specificational coding**](https://developers.google.com/machine-learning/glossary.md.txt#specificational-coding).


## convex function

<br />

A function in which the region above the graph of the function is a
[**convex set**](https://developers.google.com/machine-learning/glossary.md.txt#convex_set). The prototypical convex function is
shaped something like the letter **U**. For example, the following
are all convex functions:


![U-shaped curves, each with a single minimum point.](https://developers.google.com/static/machine-learning/glossary/images/convex_functions.png)

In contrast, the following function is not convex. Notice how the
region above the graph is not a convex set:


![A W-shaped curve with two different local minimum points.](https://developers.google.com/static/machine-learning/glossary/images/nonconvex_function.svg)

A **strictly convex function** has exactly one local minimum point, which
is also the global minimum point. The classic U-shaped functions are
strictly convex functions. However, some convex functions
(for example, straight lines) are not U-shaped.

#### Click the icon for a deeper look at the math.


A lot of the common [loss functions](https://developers.google.com/machine-learning/glossary.md.txt#loss-function), including the
following, are convex functions:

- [**L~2~ loss**](https://developers.google.com/machine-learning/glossary.md.txt#L2_loss)
- [**Log Loss**](https://developers.google.com/machine-learning/glossary.md.txt#Log_Loss)
- [**L~1~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L1_regularization)
- [**L~2~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L2_regularization)


Many variations of [**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent)
are guaranteed to find a point close to the minimum of a
strictly convex function. Similarly, many variations of
[**stochastic gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#SGD) have a high probability
(though, not a guarantee) of finding a point close to the minimum of a
strictly convex function.


The sum of two convex functions (for example,
L~2~ loss + L~1~ regularization) is a convex function.


[**Deep models**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model) are never convex functions.
Remarkably, algorithms designed for
[**convex optimization**](https://developers.google.com/machine-learning/glossary.md.txt#convex_optimization) tend to find
reasonably good solutions on deep networks anyway, even though
those solutions are not guaranteed to be a global minimum.

*** ** * ** ***

See [Convergence and convex
functions](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent#convergence_and_convex_functions)
in Machine Learning Crash Course for more information.


## convex optimization

<br />

The process of using mathematical techniques such as
[**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent) to find
the minimum of a [**convex function**](https://developers.google.com/machine-learning/glossary.md.txt#convex_function).
A great deal of research in machine learning has focused on formulating various
problems as convex optimization problems and in solving those problems more
efficiently.

For complete details, see Boyd and Vandenberghe,
[Convex
Optimization](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf).


## convex set

<br />

A subset of Euclidean space such that a line drawn between any two points in the
subset remains completely within the subset. For instance, the following two
shapes are convex sets:


![One illustration of a rectangle. Another illustration of an oval.](https://developers.google.com/static/machine-learning/glossary/images/convex_set.png)

In contrast, the following two shapes are not convex sets:


![One illustration of a pie-chart with a missing slice.
Another illustration of a wildly irregular polygon.](https://developers.google.com/static/machine-learning/glossary/images/nonconvex_set.png)


## convolution

<br />

In mathematics, casually speaking, a mixture of two functions. In machine
learning, a convolution mixes the [**convolutional
filter**](https://developers.google.com/machine-learning/glossary#convolutional_filter) and the input matrix
in order to train [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight).

The term "convolution" in machine learning is often a shorthand way of
referring to either [**convolutional operation**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_operation)
or [**convolutional layer**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_layer).

Without convolutions, a machine learning algorithm would have to learn
a separate weight for every cell in a large [**tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor). For example,
a machine learning algorithm training on 2K x 2K images would be forced to
find 4M separate weights. Thanks to convolutions, a machine learning
algorithm only has to find weights for every cell in the
[**convolutional filter**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_filter), dramatically reducing
the memory needed to train the model. When the convolutional filter is
applied, it is simply replicated across cells such that each is multiplied
by the filter.


## convolutional filter

<br />

One of the two actors in a
[**convolutional operation**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_operation). (The other actor
is a slice of an input matrix.) A convolutional filter is a matrix having
the same [**rank**](https://developers.google.com/machine-learning/glossary.md.txt#rank) as the input matrix, but a smaller shape.
For example, given a 28x28 input matrix, the filter could be any 2D matrix
smaller than 28x28.

In photographic manipulation, all the cells in a convolutional filter are
typically set to a constant pattern of ones and zeroes. In machine learning,
convolutional filters are typically seeded with random numbers and then the
network [**trains**](https://developers.google.com/machine-learning/glossary.md.txt#training) the ideal values.


## convolutional layer

<br />

A layer of a [**deep neural network**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model) in which a
[**convolutional filter**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_filter) passes along an input
matrix. For example, consider the following 3x3
[**convolutional filter**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_filter):


![A 3x3 matrix with the following values: \[\[0,1,0\], \[1,0,1\], \[0,1,0\]\]](https://developers.google.com/static/machine-learning/glossary/images/ConvolutionalFilter33.svg)

The following animation shows a convolutional layer consisting of 9
convolutional operations involving the 5x5 input matrix. Notice that each
convolutional operation works on a different 3x3 slice of the input matrix.
The resulting 3x3 matrix (on the right) consists of the results of the 9
convolutional operations:


![An animation showing two matrixes. The first matrix is the 5x5
matrix: \[\[128,97,53,201,198\], \[35,22,25,200,195\],
\[37,24,28,197,182\], \[33,28,92,195,179\], \[31,40,100,192,177\]\].
The second matrix is the 3x3 matrix:
\[\[181,303,618\], \[115,338,605\], \[169,351,560\]\].
The second matrix is calculated by applying the convolutional
filter \[\[0, 1, 0\], \[1, 0, 1\], \[0, 1, 0\]\] across
different 3x3 subsets of the 5x5 matrix.](https://developers.google.com/static/machine-learning/glossary/images/AnimatedConvolution.gif)


## convolutional neural network

<br />

A [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) in which at least one layer is a
[**convolutional layer**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_layer). A typical convolutional
neural network consists of some combination of the following layers:

- [**convolutional layers**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_layer)
- [**pooling layers**](https://developers.google.com/machine-learning/glossary.md.txt#pooling)
- [**dense layers**](https://developers.google.com/machine-learning/glossary.md.txt#dense_layer)

Convolutional neural networks have had great success in certain kinds
of problems, such as image recognition.


## convolutional operation

<br />

The following two-step mathematical operation:

1. Element-wise multiplication of the [**convolutional filter**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_filter) and a slice of an input matrix. (The slice of the input matrix has the same rank and size as the convolutional filter.)
2. Summation of all the values in the resulting product matrix.

For example, consider the following 5x5 input matrix:


![The 5x5 matrix: \[\[128,97,53,201,198\], \[35,22,25,200,195\],
\[37,24,28,197,182\], \[33,28,92,195,179\], \[31,40,100,192,177\]\].](https://developers.google.com/static/machine-learning/glossary/images/ConvolutionalLayerInputMatrix.svg)

Now imagine the following 2x2 convolutional filter:


![The 2x2 matrix: \[\[1, 0\], \[0, 1\]\]](https://developers.google.com/static/machine-learning/glossary/images/ConvolutionalLayerFilter.svg)

Each convolutional operation involves a single 2x2 slice of the
input matrix. For example, suppose we use the 2x2 slice at the
top-left of the input matrix. So, the convolution operation on
this slice looks as follows:


![Applying the convolutional filter \[\[1, 0\], \[0, 1\]\] to the top-left
2x2 section of the input matrix, which is \[\[128,97\], \[35,22\]\].
The convolutional filter leaves the 128 and 22 intact, but zeroes
out the 97 and 35. Consequently, the convolution operation yields
the value 150 (128+22).](https://developers.google.com/static/machine-learning/glossary/images/ConvolutionalLayerOperation.svg)

A [**convolutional layer**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_layer) consists of a
series of convolutional operations, each acting on a different slice
of the input matrix.


## COPA

#Metric

<br />

Abbreviation for
[**Choice of Plausible Alternatives**](https://developers.google.com/machine-learning/glossary.md.txt#Choice-of-Plausible-Alternatives).


## cost

#Metric

<br />

Synonym for [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss).


## co-training

<br />

A [**semi-supervised learning**](https://developers.google.com/machine-learning/glossary.md.txt#semi-supervised_learning) approach
particularly useful when all of the following conditions are true:

- The ratio of [**unlabeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example) to [**labeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#labeled_example) in the dataset is high.
- This is a classification problem ([**binary**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification) or [**multi-class**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class)).
- The [**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) contains two different sets of predictive features that are independent of each other and complementary.

Co-training essentially amplifies independent signals into a stronger signal.
For example, consider a [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) that
categorizes individual used cars as either *Good* or *Bad*. One set of
predictive features might focus on aggregate characteristics such as the year,
make, and model of the car; another set of predictive features might focus on
the previous owner's driving record and the car's maintenance history.

The seminal paper on co-training is [Combining Labeled and Unlabeled Data with
Co-Training](https://www.cs.cmu.edu/%7Eavrim/Papers/cotrain.pdf) by
Blum and Mitchell.


## counterfactual fairness

#responsible #Metric

<br />

A [**fairness metric**](https://developers.google.com/machine-learning/glossary.md.txt#fairness_metric) that checks whether a
[**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model) produces the same result for
one individual as it does for another individual who is identical to the first,
except with respect to one or more
[**sensitive attributes**](https://developers.google.com/machine-learning/glossary.md.txt#sensitive_attribute). Evaluating a
[**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model) for counterfactual fairness is
one method for surfacing potential sources of bias in a model.

See either of the following for more information:

- [Fairness: Counterfactual
  fairness](https://developers.google.com/machine-learning/crash-course/fairness/counterfactual-fairness) in Machine Learning Crash Course.
- [When Worlds Collide: Integrating Different Counterfactual Assumptions
  in Fairness](https://papers.nips.cc/paper/2017/file/1271a7029c9df08643b631b02cf9e116-Paper.pdf)


## coverage bias

#responsible

<br />

See [**selection bias**](https://developers.google.com/machine-learning/glossary.md.txt#selection_bias).


## crash blossom

<br />

A sentence or phrase with an ambiguous meaning.
Crash blossoms present a significant problem in [**natural
language understanding**](https://developers.google.com/machine-learning/glossary#natural_language_understanding).
For example, the headline *Red Tape Holds Up Skyscraper* is a
crash blossom because an NLU model could interpret the headline literally or
figuratively.

#### Click the icon for additional notes.

Just to clarify that mysterious headline:

- **Red Tape** could refer to either of the following:
  - An adhesive
  - Excessive bureaucracy
- **Holds Up** could refer to either of the following:
  - Structural support
  - Delays

*** ** * ** ***


## critic

<br />

Synonym for [**Deep Q-Network**](https://developers.google.com/machine-learning/glossary.md.txt#deep_q-network).


## cross-entropy

#Metric

<br />

A generalization of [**Log Loss**](https://developers.google.com/machine-learning/glossary.md.txt#Log_Loss) to
[**multi-class classification problems**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class). Cross-entropy
quantifies the difference between two probability distributions. See also
[**perplexity**](https://developers.google.com/machine-learning/glossary.md.txt#perplexity).


## cross-validation

<br />

A mechanism for estimating how well a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) would generalize to
new data by testing the model against one or more non-overlapping data subsets
withheld from the [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set).


## cumulative distribution function (CDF)

#Metric

<br />

A function that defines the frequency of samples less than or equal to a
target value. For example, consider a normal distribution of continuous values.
A CDF tells you that approximately 50% of samples should be less than or equal
to the mean and that approximately 84% of samples should be less than or equal
to one standard deviation above the mean.


## D

<br />


## data analysis

<br />

Obtaining an understanding of data by considering samples, measurement,
and visualization. Data analysis can be particularly useful when a
dataset is first received, before one builds the first [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model).
It is also crucial in understanding experiments and debugging problems with
the system.


## data augmentation

<br />

Artificially boosting the range and number of
[**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) examples
by transforming existing
[**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) to create additional examples. For example,
suppose images are one of your
[**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature), but your dataset doesn't
contain enough image examples for the model to learn useful associations.
Ideally, you'd add enough
[**labeled**](https://developers.google.com/machine-learning/glossary.md.txt#label) images to your dataset to
enable your model to train properly. If that's not possible, data augmentation
can rotate, stretch, and reflect each image to produce many variants of the
original picture, possibly yielding enough labeled data to enable excellent
training.


## DataFrame

#fundamentals

<br />

A popular [**pandas**](https://developers.google.com/machine-learning/glossary.md.txt#pandas) data type for representing
[**datasets**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) in memory.

A DataFrame is analogous to a table or a spreadsheet. Each column of
a DataFrame has a name (a header), and each row is identified by a
unique number.

Each column in a DataFrame is structured like a 2D array, except that
each column can be assigned its own data type.

See also the official
[**pandas.DataFrame reference
page**](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html).


## data parallelism

<br />

A way of scaling [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) or [**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference)
that replicates an entire [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) onto
multiple devices and then passes a subset of the input data to each device.
Data parallelism can enable training and inference on very large
[**batch sizes**](https://developers.google.com/machine-learning/glossary.md.txt#batch_size); however, data parallelism requires that the
model be small enough to fit on all devices.

Data parallelism typically speeds training and inference.

See also [**model parallelism**](https://developers.google.com/machine-learning/glossary.md.txt#model-parallelism).


## Dataset API (tf.data)

#TensorFlow

<br />

A high-level [**TensorFlow**](https://developers.google.com/machine-learning/glossary.md.txt#TensorFlow) API for reading data and
transforming it into a form that a machine learning algorithm requires.
A `tf.data.Dataset` object represents a sequence of elements, in which
each element contains one or more [**Tensors**](https://developers.google.com/machine-learning/glossary.md.txt#tensor). A `tf.data.Iterator`
object provides access to the elements of a `Dataset`.


## data set or dataset

#fundamentals

<br />

A collection of raw data, commonly (but not exclusively) organized in one
of the following formats:

- a spreadsheet
- a file in CSV (comma-separated values) format


## decision boundary

<br />

The separator between
[**classes**](https://developers.google.com/machine-learning/glossary.md.txt#class) learned by a
[**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) in a
[**binary class**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification) or
[**multi-class classification problems**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class). For example,
in the following image representing a binary classification problem,
the decision boundary is the frontier between the orange class and
the blue class:


![A well-defined boundary between one class and another.](https://developers.google.com/static/machine-learning/glossary/images/decision_boundary.png)


## decision forest

#df

<br />

A model created from multiple [**decision trees**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree).
A decision forest makes a prediction by aggregating the predictions of
its decision trees. Popular types of decision forests include
[**random forests**](https://developers.google.com/machine-learning/glossary.md.txt#random-forest) and [**gradient boosted trees**](https://developers.google.com/machine-learning/glossary.md.txt#gbt).

See the [Decision
Forests](https://developers.google.com/machine-learning/decision-forests/intro-to-decision-forests-real)
section in the Decision Forests course for more information.


## decision threshold

<br />

Synonym for [**classification threshold**](https://developers.google.com/machine-learning/glossary.md.txt#classification_threshold).


## decision tree

#df

<br />

A supervised learning model composed of a set of
[**conditions**](https://developers.google.com/machine-learning/glossary.md.txt#condition) and [**leaves**](https://developers.google.com/machine-learning/glossary.md.txt#leaf) organized hierarchically.
For example, the following is a decision tree:


![A decision tree consisting of four conditions arranged
hierarchically, which lead to five leaves.](https://developers.google.com/static/machine-learning/glossary/images/DecisionTree.png)


## decoder

<br />

In general, any ML system that converts from a processed, dense, or
internal representation to a more raw, sparse, or external representation.

Decoders are often a component of a larger model, where they are frequently
paired with an [**encoder**](https://developers.google.com/machine-learning/glossary.md.txt#encoder).

In [**sequence-to-sequence tasks**](https://developers.google.com/machine-learning/glossary.md.txt#sequence-to-sequence-task), a decoder
starts with the internal state generated by the encoder to predict the next
sequence.

Refer to [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer) for the definition of a decoder within
the Transformer architecture.

See [Large language models](https://developers.google.com/machine-learning/crash-course/llm.md.txt)
in Machine Learning Crash Course for more information.


## deep model

#fundamentals

<br />

A [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) containing more than one
[**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer).

A deep model is also called a **deep neural network**.

Contrast with [**wide model**](https://developers.google.com/machine-learning/glossary.md.txt#wide_model).


## deep neural network

<br />

Synonym for [**deep model**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model).


## Deep Q-Network (DQN)

<br />

In [**Q-learning**](https://developers.google.com/machine-learning/glossary.md.txt#q-learning), a deep [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network)
that predicts [**Q-functions**](https://developers.google.com/machine-learning/glossary.md.txt#q-function).

**Critic** is a synonym for Deep Q-Network.


## demographic parity

#responsible #Metric

<br />

A [**fairness metric**](https://developers.google.com/machine-learning/glossary.md.txt#fairness_metric) that is satisfied if
the results of a model's classification are not dependent on a
given [**sensitive attribute**](https://developers.google.com/machine-learning/glossary.md.txt#sensitive_attribute).

For example, if both Lilliputians and Brobdingnagians apply to
Glubbdubdrib University, demographic parity is achieved if the percentage
of Lilliputians admitted is the same as the percentage of Brobdingnagians
admitted, irrespective of whether one group is on average more qualified
than the other.

Contrast with [**equalized odds**](https://developers.google.com/machine-learning/glossary.md.txt#equalized_odds) and
[**equality of opportunity**](https://developers.google.com/machine-learning/glossary.md.txt#equality_of_opportunity), which permit
classification results in aggregate to depend on sensitive attributes,
but don't permit classification results for certain specified
[**ground truth**](https://developers.google.com/machine-learning/glossary.md.txt#ground_truth) labels to depend on sensitive attributes. See
["Attacking
discrimination with smarter machine learning"](http://research.google.com/bigpicture/attacking-discrimination-in-ml/) for a visualization
exploring the tradeoffs when optimizing for demographic parity.

See [Fairness: demographic
parity](https://developers.google.com/machine-learning/crash-course/fairness/demographic-parity)
in Machine Learning Crash Course for more information.


## denoising

<br />

A common approach to [**self-supervised learning**](https://developers.google.com/machine-learning/glossary.md.txt#self-supervised-learning)
in which:

1. [**Noise**](https://developers.google.com/machine-learning/glossary.md.txt#noise) is artificially added to the dataset.
2. The [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) tries to remove the noise.

Denoising enables learning from [**unlabeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example).
The original [**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) serves as the target or
[**label**](https://developers.google.com/machine-learning/glossary.md.txt#label) and
the noisy data as the input.

Some [**masked language models**](https://developers.google.com/machine-learning/glossary.md.txt#masked-language-model) use denoising
as follows:

1. Noise is artificially added to an unlabeled sentence by masking some of the tokens.
2. The model tries to predict the original tokens.


## dense feature

#fundamentals

<br />

A [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) in which most or all values are nonzero, typically
a [**Tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) of floating-point values. For example, the following
10-element Tensor is dense because 9 of its values are nonzero:

|---|---|---|---|---|---|---|---|---|---|
| 8 | 3 | 7 | 5 | 2 | 4 | 0 | 4 | 9 | 6 |

Contrast with [**sparse feature**](https://developers.google.com/machine-learning/glossary.md.txt#sparse_features).


## dense layer

<br />

Synonym for [**fully connected layer**](https://developers.google.com/machine-learning/glossary.md.txt#fully_connected_layer).


## depth

#fundamentals

<br />

The sum of the following in a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network):

- the number of [**hidden layers**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer)
- the number of [**output layers**](https://developers.google.com/machine-learning/glossary.md.txt#output_layer), which is typically 1
- the number of any [**embedding layers**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_layer)

For example, a neural network with five hidden layers and one output layer
has a depth of 6.

Notice that the [**input layer**](https://developers.google.com/machine-learning/glossary.md.txt#input-layer) doesn't
influence depth.


## depthwise separable convolutional neural network (sepCNN)

<br />

A [**convolutional neural network**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_neural_network)
architecture based on
[Inception](https://github.com/tensorflow/tpu/tree/master/models/experimental/inception),
but where Inception modules are replaced with depthwise separable
convolutions. Also known as Xception.

A depthwise separable convolution (also abbreviated as separable convolution)
factors a standard 3D convolution into two separate convolution operations
that are more computationally efficient: first, a depthwise convolution,
with a depth of 1 (n ✕ n ✕ 1), and then second, a pointwise convolution,
with length and width of 1 (1 ✕ 1 ✕ n).

To learn more, see [Xception: Deep Learning with Depthwise Separable
Convolutions](https://arxiv.org/pdf/1610.02357.pdf).


## derived label

<br />

Synonym for [**proxy label**](https://developers.google.com/machine-learning/glossary.md.txt#proxy_labels).


## deterministic

<br />

A system that always returns the same output for a given input.
For example, the [**ReLU**](https://developers.google.com/machine-learning/glossary.md.txt#ReLU) function is deterministic because:

- When the input is negative, the output is always 0.
- When the input is nonnegative, the output always equals the input.

By contrast, a function that returns a random number each
time it is called is [**nondeterministic**](https://developers.google.com/machine-learning/glossary.md.txt#nondeterministic).

Deterministic systems are generally much easier to test than
nondeterministic systems.

LLMs are usually nondeterministic; that is, the LLM's
[**response**](https://developers.google.com/machine-learning/glossary.md.txt#response) to the same
[**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) often differs.


## device

#TensorFlow #GoogleCloud

<br />

An overloaded term with the following two possible definitions:

1. A category of hardware that can run a TensorFlow session, including CPUs, GPUs, and [**TPUs**](https://developers.google.com/machine-learning/glossary.md.txt#TPU).
2. When training an ML model on [**accelerator chips**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip) (GPUs or TPUs), the part of the system that actually manipulates [**tensors**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) and [**embeddings**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_layer). The device runs on accelerator chips. In contrast, the [**host**](https://developers.google.com/machine-learning/glossary.md.txt#host) typically runs on a CPU.


## differential privacy

<br />

In machine learning, an anonymization approach to protect any sensitive data
(for example, an individual's personal information) included in a model's
[**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set) from being exposed. This approach ensures
that the [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) doesn't learn or remember much about a specific
individual. This is accomplished by sampling and adding noise during model
training to obscure individual data points, mitigating the risk of exposing
sensitive training data.

Differential privacy is also used outside of machine learning. For example,
data scientists sometimes use differential privacy to protect individual
privacy when computing product usage statistics for different demographics.


## dimension reduction

<br />

Decreasing the number of dimensions used to represent a particular feature
in a feature vector, typically by
converting to an [**embedding vector**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_vector).


## dimensions

<br />

Overloaded term having any of the following definitions:

- The number of levels of coordinates in a [**Tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor). For
  example:

  - A scalar has zero dimensions; for example, `["Hello"]`.
  - A vector has one dimension; for example, `[3, 5, 7, 11]`.
  - A matrix has two dimensions; for example, `[[2, 4, 18], [5, 7, 14]]`. You can uniquely specify a particular cell in a one-dimensional vector with one coordinate; you need two coordinates to uniquely specify a particular cell in a two-dimensional matrix.
- The number of entries in a [**feature vector**](https://developers.google.com/machine-learning/glossary.md.txt#feature_vector).

- The number of elements in an [**embedding layer**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_layer).


## direct prompting

#generativeAI

<br />

Synonym for [**zero-shot prompting**](https://developers.google.com/machine-learning/glossary.md.txt#zero-shot-prompting).


## discrete feature

#fundamentals

<br />

A [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) with a finite set of possible values. For example,
a feature whose values may only be *animal* , *vegetable* , or *mineral* is a
discrete (or categorical) feature.

Contrast with [**continuous feature**](https://developers.google.com/machine-learning/glossary.md.txt#continuous_feature).


## discriminative model

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) that predicts [**labels**](https://developers.google.com/machine-learning/glossary.md.txt#label) from a set of one or
more [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature). More formally, discriminative models define the
conditional probability of an output given the features and
[**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight); that is:

```
p(output | features, weights)
```

For example, a model that predicts whether an email is spam from features
and weights is a discriminative model.

The vast majority of supervised learning models, including classification
and regression models, are discriminative models.

Contrast with [**generative model**](https://developers.google.com/machine-learning/glossary.md.txt#generative_model).


## discriminator

<br />

A system that determines whether [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) are real or fake.

Alternatively, the subsystem within a [**generative adversarial
network**](https://developers.google.com/machine-learning/glossary#generative_adversarial_network) that determines whether
the examples created by the [**generator**](https://developers.google.com/machine-learning/glossary.md.txt#generator) are real or fake.

See [The discriminator](https://developers.google.com/machine-learning/gan/discriminator.md.txt)
in the GAN course for more information.


## disparate impact

#responsible

<br />

Making decisions about people that impact different population
subgroups disproportionately. This usually refers to situations
where an algorithmic decision-making process harms or benefits
some subgroups more than others.

For example, suppose an algorithm that determines a Lilliputian's
eligibility for a miniature-home loan is more likely to classify
them as "ineligible" if their mailing address contains a certain
postal code. If Big-Endian Lilliputians are more likely to have
mailing addresses with this postal code than Little-Endian Lilliputians,
then this algorithm may result in disparate impact.

Contrast with [**disparate treatment**](https://developers.google.com/machine-learning/glossary.md.txt#disparate_treatment),
which focuses on disparities that result when subgroup characteristics
are explicit inputs to an algorithmic decision-making process.


## disparate treatment

#responsible

<br />

Factoring subjects' [**sensitive attributes**](https://developers.google.com/machine-learning/glossary.md.txt#sensitive_attribute)
into an algorithmic decision-making process such that different subgroups
of people are treated differently.

For example, consider an algorithm that
determines Lilliputians' eligibility for a miniature-home loan based on the
data they provide in their loan application. If the algorithm uses a
Lilliputian's affiliation as Big-Endian or Little-Endian as an input, it
is enacting disparate treatment along that dimension.

Contrast with [**disparate impact**](https://developers.google.com/machine-learning/glossary.md.txt#disparate_impact), which focuses
on disparities in the societal impacts of algorithmic decisions on subgroups,
irrespective of whether those subgroups are inputs to the model.

> [!WARNING]
> **Warning:** Because sensitive attributes are almost always correlated with other features the data may have, explicitly removing sensitive attribute information doesn't guarantee that subgroups will be treated equally. For example, removing sensitive demographic attributes from a training dataset that still includes postal code as a feature may address disparate treatment of subgroups, but there still might be disparate impact upon these groups because postal code might serve as a [**proxy**](https://developers.google.com/machine-learning/glossary.md.txt#proxy_sensitive_attributes) for other demographic information.


## distillation

#generativeAI

<br />

The process of reducing the size of one [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) (known as the
**teacher** ) into a smaller model (known as the **student**) that emulates
the original model's predictions as faithfully as possible. Distillation
is useful because the smaller model has two key benefits over the larger
model (the teacher):

- Faster inference time
- Reduced memory and energy usage

However, the student's predictions are typically not as good as
the teacher's predictions.

Distillation trains the student model to minimize a
[**loss function**](https://developers.google.com/machine-learning/glossary.md.txt#loss-function) based on the difference between the outputs
of the predictions of the student and teacher models.

Compare and contrast distillation with the following terms:

- [**fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning)
- [**prompt-based learning**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-based-learning)

See [LLMs: Fine-tuning, distillation, and prompt
engineering](https://developers.google.com/machine-learning/crash-course/llm/tuning)
in Machine Learning Crash Course for more information.


## distribution

<br />

The frequency and range of different values for a given
[**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) or [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label).
A distribution captures how likely a particular value is.

The following image shows histograms of two different distributions:

- On the left, a power law distribution of wealth versus the number of people possessing that wealth.
- On the right, a normal distribution of height versus the number of people possessing that height.


![Two histograms. One histogram shows a power law distribution with
wealth on the x-axis and number of people having that wealth on the
y-axis. Most people have very little wealth, and a few people have
a lot of wealth. The other histogram shows a normal distribution
with height on the x-axis and number of people having that height
on the y-axis. Most people are clustered somewhere near the mean.](https://developers.google.com/static/machine-learning/glossary/images/Distributions.png)

Understanding each feature and label's distribution can help you determine how
to [**normalize**](https://developers.google.com/machine-learning/glossary.md.txt#normalization) values and detect [**outliers**](https://developers.google.com/machine-learning/glossary.md.txt#outliers).

The phrase **out of distribution** refers to a value that doesn't appear in the
dataset or is very rare. For example, an image of the planet Saturn would be
considered out of distribution for a dataset consisting of cat images.


## divisive clustering

#clustering

<br />

See [**hierarchical clustering**](https://developers.google.com/machine-learning/glossary.md.txt#hierarchical_clustering).


## downsampling

<br />

Overloaded term that can mean either of the following:

- Reducing the amount of information in a [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) in order to [**train**](https://developers.google.com/machine-learning/glossary.md.txt#training) a model more efficiently. For example, before training an image recognition model, downsampling high-resolution images to a lower-resolution format.
- Training on a disproportionately low percentage of over-represented [**class**](https://developers.google.com/machine-learning/glossary.md.txt#class) examples in order to improve model training on under-represented classes. For example, in a [**class-imbalanced
  dataset**](https://developers.google.com/machine-learning/glossary#class_imbalanced_data_set), models tend to learn a lot about the [**majority class**](https://developers.google.com/machine-learning/glossary.md.txt#majority_class) and not enough about the [**minority class**](https://developers.google.com/machine-learning/glossary.md.txt#minority_class). Downsampling helps balance the amount of training on the majority and minority classes.

See [Datasets: Imbalanced
datasets](https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets)
in Machine Learning Crash Course for more information.


## DQN

<br />

Abbreviation for [**Deep Q-Network**](https://developers.google.com/machine-learning/glossary.md.txt#deep_q-network).


## dropout regularization

<br />

A form of [**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization) useful in training
[**neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network). Dropout regularization
removes a random selection of a fixed number of the units in a network
layer for a single gradient step. The more units dropped out, the stronger
the regularization. This is analogous to training the network to emulate
an exponentially large [**ensemble**](https://developers.google.com/machine-learning/glossary.md.txt#ensemble) of smaller networks.
For full details, see
[Dropout: A Simple Way to Prevent Neural Networks from
Overfitting](http://jmlr.org/papers/volume15/srivastava14a/srivastava14a.pdf).


## dynamic

#fundamentals

<br />

Something done frequently or continuously.
The terms **dynamic** and **online** are synonyms in machine learning.
The following are common uses of **dynamic** and **online** in machine
learning:

- A [**dynamic model**](https://developers.google.com/machine-learning/glossary.md.txt#dynamic_model) (or **online model**) is a model that is retrained frequently or continuously.
- **Dynamic training** (or **online training**) is the process of training frequently or continuously.
- **Dynamic inference** (or **online inference**) is the process of generating predictions on demand.


## dynamic model

#fundamentals

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) that is frequently (maybe even continuously)
retrained. A dynamic model is a "lifelong learner" that
constantly adapts to evolving data. A dynamic model is also known as an
**online model**.

Contrast with [**static model**](https://developers.google.com/machine-learning/glossary.md.txt#static-model).


## E

<br />


## eager execution

#TensorFlow

<br />

A TensorFlow programming environment in which [**operations**](https://developers.google.com/machine-learning/glossary.md.txt#Operation)
run immediately. In contrast, operations called in
[**graph execution**](https://developers.google.com/machine-learning/glossary.md.txt#graph_execution) don't run until they are explicitly
evaluated. Eager execution is an
[imperative interface](https://wikipedia.org/wiki/Imperative_programming), much
like the code in most programming languages. Eager execution programs are
generally far easier to debug than graph execution programs.


## early stopping

#fundamentals

<br />

A method for [**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization) that involves ending
[**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) *before* training loss finishes
decreasing. In early stopping, you intentionally stop training the model
when the loss on a [**validation dataset**](https://developers.google.com/machine-learning/glossary.md.txt#validation_set) starts to
increase; that is, when
[**generalization**](https://developers.google.com/machine-learning/glossary.md.txt#generalization) performance worsens.

#### Click the icon for additional notes.


Early stopping may seem counterintuitive. After all, telling a model to halt
training while the loss is still decreasing may seem like telling a chef to
stop cooking before the dessert has fully baked. However, training a model for
too long can lead to [overfitting](https://developers.google.com/machine-learning/glossary.md.txt#overfitting). That is, if you
train a model too long, the model may fit the training data so closely that
the model doesn't make good predictions on new examples.

*** ** * ** ***

Contrast with [**early exit**](https://developers.google.com/machine-learning/glossary.md.txt#early-exit).


## earth mover's distance (EMD)

#Metric

<br />

A measure of the relative similarity of two [**distributions**](https://developers.google.com/machine-learning/glossary.md.txt#distribution).
The lower the earth mover's distance, the more similar the distributions.


## edit distance

#Metric

<br />

A measurement of how similar two text strings are to each other.
In machine learning, edit distance is useful for the following reasons:

- Edit distance is easy to compute.
- Edit distance can compare two strings known to be similar to each other.
- Edit distance can determine the degree to which different strings are similar to a given string.

Several definitions of edit distance exist, each using different string
operations. See [**Levenshtein distance**](https://developers.google.com/machine-learning/glossary.md.txt#Levenshtein_distance) for an
example.


## Einsum notation

<br />

An efficient notation for describing how two [**tensors**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) are to be
combined. The tensors are combined by multiplying the elements of one tensor
by the elements of the other tensor and then summing the products.
Einsum notation uses symbols to identify the axes of each tensor, and those
same symbols are rearranged to specify the shape of the new resulting tensor.

[**NumPy**](https://developers.google.com/machine-learning/glossary.md.txt#numpy) provides a common Einsum implementation.


## embedding layer

#fundamentals

<br />

A special [**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer) that trains on a
high-dimensional [**categorical**](https://developers.google.com/machine-learning/glossary.md.txt#categorical_data) feature to
gradually learn a lower dimension embedding vector. An
embedding layer enables a neural network to train far more
efficiently than training just on the high-dimensional categorical feature.

For example, Earth currently supports about 73,000 tree species. Suppose
tree species is a [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) in your model, so your model's
input layer includes a [**one-hot vector**](https://developers.google.com/machine-learning/glossary.md.txt#one-hot_encoding) 73,000
elements long.
For example, perhaps `baobab` would be represented something like this:


![An array of 73,000 elements. The first 6,232 elements hold the value
0. The next element holds the value 1. The final 66,767 elements hold
the value zero.](https://developers.google.com/static/machine-learning/glossary/images/One-HotRepresentationOfTreeSpecies.png)

A 73,000-element array is very long. If you don't add an embedding layer
to the model, training is going to be very time consuming due to
multiplying 72,999 zeros. Perhaps you pick the embedding layer to consist
of 12 dimensions. Consequently, the embedding layer will gradually learn
a new embedding vector for each tree species.

In certain situations, [**hashing**](https://developers.google.com/machine-learning/glossary.md.txt#hashing) is a reasonable alternative
to an embedding layer.

See [Embeddings](https://developers.google.com/machine-learning/crash-course/embeddings.md.txt)
in Machine Learning Crash Course for more information.


## embedding space

<br />

The d-dimensional vector space that features from a higher-dimensional
vector space are mapped to. Embedding space is trained to capture structure
that is meaningful for the intended application.

The [dot product](https://wikipedia.org/wiki/Dot_product)
of two embeddings is a measure of their similarity.


## embedding vector

<br />

Broadly speaking, an array of floating-point numbers taken from **any**
[**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer) that describe the inputs to that hidden layer.
Often, an embedding vector is the array of floating-point numbers trained in
an embedding layer. For example, suppose an embedding layer must learn an
embedding vector for each of the 73,000 tree species on Earth. Perhaps the
following array is the embedding vector for a baobab tree:


![An array of 12 elements, each holding a floating-point number
between 0.0 and 1.0.](https://developers.google.com/static/machine-learning/glossary/images/EmbeddingBaobab.png)

An embedding vector is not a bunch of random numbers. An embedding layer
determines these values through training, similar to the way a
neural network learns other weights during training. Each element of the
array is a rating along some characteristic of a tree species. Which
element represents which tree species' characteristic? That's very hard
for humans to determine.

The mathematically remarkable part of an embedding vector is that similar
items have similar sets of floating-point numbers. For example, similar
tree species have a more similar set of floating-point numbers than
dissimilar tree species. Redwoods and sequoias are related tree species,
so they'll have a more similar set of floating-pointing numbers than
redwoods and coconut palms. The numbers in the embedding vector will
change each time you retrain the model, even if you retrain the model
with identical input.


## emergent behavior

<br />

An LLM's ability to generate responses for prompts that it was not explicitly
trained on.


## empirical cumulative distribution function (eCDF or
EDF)

#Metric

<br />

A [**cumulative distribution function**](https://developers.google.com/machine-learning/glossary.md.txt#cumulative_distribution_function)
based on *empirical measurements* from a real dataset. The value of the
function at any point along the x-axis is the fraction of observations in
the dataset that are less than or equal to the specified value.


## empirical risk minimization (ERM)

<br />

Choosing the function that minimizes loss on the training set. Contrast
with [**structural risk minimization**](https://developers.google.com/machine-learning/glossary.md.txt#SRM).


## encoder

<br />

In general, any ML system that converts from a raw, sparse, or external
representation into a more processed, denser, or more internal representation.

Encoders are often a component of a larger model, where they are frequently
paired with a [**decoder**](https://developers.google.com/machine-learning/glossary.md.txt#decoder). Some [**Transformers**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer)
pair encoders with decoders, though other Transformers use only the encoder
or only the decoder.

Some systems use the encoder's output as the input to a classification or
regression network.

In [**sequence-to-sequence tasks**](https://developers.google.com/machine-learning/glossary.md.txt#sequence-to-sequence-task), an encoder
takes an input sequence and returns an internal state (a vector). Then, the
[**decoder**](https://developers.google.com/machine-learning/glossary.md.txt#decoder) uses that internal state to predict the next sequence.

Refer to [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer) for the definition of an encoder in
the Transformer architecture.

See [LLMs: What's a large language
model](https://developers.google.com/machine-learning/crash-course/llm/transformers)
in Machine Learning Crash Course for more information.


## endpoints

<br />

A network-addressable location (typically a URL) where a service can be reached.


## ensemble

<br />

A collection of [**models**](https://developers.google.com/machine-learning/glossary.md.txt#model) trained independently whose predictions
are averaged or aggregated. In many cases, an ensemble produces better
predictions than a single model. For example, a
[**random forest**](https://developers.google.com/machine-learning/glossary.md.txt#random-forest) is an ensemble built from multiple
[**decision trees**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree). Note that not all
[**decision forests**](https://developers.google.com/machine-learning/glossary.md.txt#decision-forest) are ensembles.

See [Random
Forest](https://developers.google.com/machine-learning/decision-forests/intro-to-decision-forests)
in Machine Learning Crash Course for more information.


## entropy

#df #Metric

<br />

In
[information theory](https://wikipedia.org/wiki/Information_theory),
a description of how unpredictable a probability
distribution is. Alternatively, entropy is also defined as how much
information each [**example**](https://developers.google.com/machine-learning/glossary.md.txt#example) contains. A distribution has
the highest possible entropy when all values of a random variable are
equally likely.

The entropy of a set with two possible values "0" and "1" (for example,
the labels in a [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification) problem)
has the following formula:

H = -p log p - q log q = -p log p - (1-p) \* log (1-p)

where:

- H is the entropy.
- p is the fraction of "1" examples.
- q is the fraction of "0" examples. Note that q = (1 - p)
- log is generally log~2~. In this case, the entropy unit is a bit.

For example, suppose the following:

- 100 examples contain the value "1"
- 300 examples contain the value "0"

Therefore, the entropy value is:

- p = 0.25
- q = 0.75
- H = (-0.25)log~2~(0.25) - (0.75)log~2~(0.75) = 0.81 bits per example

A set that is perfectly balanced (for example, 200 "0"s and 200 "1"s)
would have an entropy of 1.0 bit per example. As a set becomes more
[**imbalanced**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set), its entropy moves towards 0.0.

In [**decision trees**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), entropy helps formulate
[**information gain**](https://developers.google.com/machine-learning/glossary.md.txt#information-gain) to help the
[**splitter**](https://developers.google.com/machine-learning/glossary.md.txt#splitter) select the [**conditions**](https://developers.google.com/machine-learning/glossary.md.txt#condition)
during the growth of a classification decision tree.

Compare entropy with:

- [**gini impurity**](https://developers.google.com/machine-learning/glossary.md.txt#gini-impurity)
- [**cross-entropy**](https://developers.google.com/machine-learning/glossary.md.txt#cross-entropy) loss function

Entropy is often called *Shannon's entropy*.

See [Exact splitter for binary classification with numerical
features](https://developers.google.com/machine-learning/decision-forests/binary-classification)
in the Decision Forests course for more information.


## environment

<br />

In reinforcement learning, the world that contains the [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent)
and allows the agent to observe that world's [**state**](https://developers.google.com/machine-learning/glossary.md.txt#state). For example,
the represented world can be a game like chess, or a physical world like a
maze. When the agent applies an [**action**](https://developers.google.com/machine-learning/glossary.md.txt#action) to the environment,
then the environment transitions between states.


## environment grounding

<br />

The raw data that flows back to the agent during the [**feedback**](https://developers.google.com/machine-learning/glossary.md.txt#feedback)
stage of the [**agentic loop**](https://developers.google.com/machine-learning/glossary.md.txt#agentic-loop). For example,
environment grounding for an agent might include error logs or
the HTML of a newly created web page.


## episode

<br />

In reinforcement learning, each of the repeated attempts by the
[**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent) to learn an [**environment**](https://developers.google.com/machine-learning/glossary.md.txt#environment).


## episodic memory

<br />

In LLMs, information *learned* after training. In contrast,
[**semantic memory**](https://developers.google.com/machine-learning/glossary.md.txt#semantic-memory) is information learned
*during* training. Episodic memory can be temporary (for example,
lasting only within the current chatbot session) or more permanent
(for example, persisting for each session the user invokes).

See also [**procedural memory**](https://developers.google.com/machine-learning/glossary.md.txt#procedural-memory).


## epoch

#fundamentals

<br />

A full training pass over the entire [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set)
such that each [**example**](https://developers.google.com/machine-learning/glossary.md.txt#example) has been processed once.

An epoch represents `N`/[**batch size**](https://developers.google.com/machine-learning/glossary.md.txt#batch_size)
training [**iterations**](https://developers.google.com/machine-learning/glossary.md.txt#iteration), where `N` is the
total number of examples.

For instance, suppose the following:

- The dataset consists of 1,000 examples.
- The batch size is 50 examples.

Therefore, a single epoch requires 20 iterations:

```
1 epoch = (N/batch size) = (1,000 / 50) = 20 iterations
```

See [Linear regression:
Hyperparameters](https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters)
in Machine Learning Crash Course for more information.


## epsilon greedy policy

<br />

In reinforcement learning, a [**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy) that either follows a
[**random policy**](https://developers.google.com/machine-learning/glossary.md.txt#random_policy) with epsilon probability or a
[**greedy policy**](https://developers.google.com/machine-learning/glossary.md.txt#greedy_policy) otherwise. For example, if epsilon is
0.9, then the policy follows a random policy 90% of the time and a greedy
policy 10% of the time.

Over successive episodes, the algorithm reduces epsilon's value in order
to shift from following a random policy to following a greedy policy. By
shifting the policy, the agent first randomly explores the environment and
then greedily exploits the results of random exploration.


## equality of opportunity

#responsible #Metric

<br />

A [**fairness metric**](https://developers.google.com/machine-learning/glossary.md.txt#fairness_metric) to assess whether a model is
predicting the desirable outcome equally well for all values of a
[**sensitive attribute**](https://developers.google.com/machine-learning/glossary.md.txt#sensitive_attribute). In other words, if the
desirable outcome for a model is the [**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class),
the goal would be to have the [**true positive rate**](https://developers.google.com/machine-learning/glossary.md.txt#TP_rate) be the
same for all groups.

Equality of opportunity is related to [**equalized odds**](https://developers.google.com/machine-learning/glossary.md.txt#equalized_odds),
which requires that *both* the true positive rates and
[**false positive rates**](https://developers.google.com/machine-learning/glossary.md.txt#FP_rate) are the same for all groups.

Suppose Glubbdubdrib University admits both Lilliputians and Brobdingnagians
to a rigorous mathematics program. Lilliputians' secondary schools offer a
robust curriculum of math classes, and the vast majority of students are
qualified for the university program. Brobdingnagians' secondary schools don't
offer math classes at all, and as a result, far fewer of their students are
qualified. Equality of opportunity is satisfied for the preferred label of
"admitted" with respect to nationality (Lilliputian or Brobdingnagian) if
qualified students are equally likely to be admitted irrespective of whether
they're a Lilliputian or a Brobdingnagian.

For example, suppose 100 Lilliputians and 100 Brobdingnagians apply to
Glubbdubdrib University, and admissions decisions are made as follows:

**Table 1.** Lilliputian applicants (90% are qualified)

|   | Qualified | Unqualified |
| Admitted | 45 | 3 |
| Rejected | 45 | 7 |
| Total | 90 | 10 |
|---|---|---|
| Percentage of qualified students admitted: 45/90 = 50% Percentage of unqualified students rejected: 7/10 = 70% Total percentage of Lilliputian students admitted: (45+3)/100 = 48% |||

**Table 2.** Brobdingnagian applicants (10% are qualified):

|   | Qualified | Unqualified |
| Admitted | 5 | 9 |
| Rejected | 5 | 81 |
| Total | 10 | 90 |
|---|---|---|
| Percentage of qualified students admitted: 5/10 = 50% Percentage of unqualified students rejected: 81/90 = 90% Total percentage of Brobdingnagian students admitted: (5+9)/100 = 14% |||

The preceding examples satisfy equality of opportunity for acceptance of
qualified students because qualified Lilliputians and Brobdingnagians both
have a 50% chance of being admitted.

While equality of opportunity is satisfied, the following two fairness metrics
are not satisfied:

- [**demographic parity**](https://developers.google.com/machine-learning/glossary.md.txt#demographic_parity): Lilliputians and Brobdingnagians are admitted to the university at different rates; 48% of Lilliputians students are admitted, but only 14% of Brobdingnagian students are admitted.
- [**equalized odds**](https://developers.google.com/machine-learning/glossary.md.txt#equalized_odds): While qualified Lilliputian and Brobdingnagian students both have the same chance of being admitted, the additional constraint that unqualified Lilliputians and Brobdingnagians both have the same chance of being rejected is not satisfied. Unqualified Lilliputians have a 70% rejection rate, whereas unqualified Brobdingnagians have a 90% rejection rate.

See [Fairness: Equality of
opportunity](https://developers.google.com/machine-learning/crash-course/fairness/equality-of-opportunity)
in Machine Learning Crash Course for more information.


## equalized odds

#responsible #Metric

<br />

A fairness metric to assess whether a model is predicting outcomes equally
well for all values of a [**sensitive attribute**](https://developers.google.com/machine-learning/glossary.md.txt#sensitive_attribute) with
respect to both the [**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class) and
[**negative class**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class)---not just one class or the other
exclusively. In other words, both the [**true positive rate**](https://developers.google.com/machine-learning/glossary.md.txt#TP_rate)
and [**false negative rate**](https://developers.google.com/machine-learning/glossary.md.txt#false-negative-rate) should be the same for
all groups.

Equalized odds is related to
[**equality of opportunity**](https://developers.google.com/machine-learning/glossary.md.txt#equality_of_opportunity), which only focuses
on error rates for a single class (positive or negative).

For example, suppose Glubbdubdrib University admits both Lilliputians and
Brobdingnagians to a rigorous mathematics program. Lilliputians' secondary
schools offer a robust curriculum of math classes, and the vast majority of
students are qualified for the university program. Brobdingnagians' secondary
schools don't offer math classes at all, and as a result, far fewer of
their students are qualified. Equalized odds is satisfied provided that no
matter whether an applicant is a Lilliputian or a Brobdingnagian, if they
are qualified, they are equally as likely to get admitted to the program,
and if they are not qualified, they are equally as likely to get rejected.

Suppose 100 Lilliputians and 100 Brobdingnagians apply to Glubbdubdrib
University, and admissions decisions are made as follows:

**Table 3.** Lilliputian applicants (90% are qualified)

|   | Qualified | Unqualified |
| Admitted | 45 | 2 |
| Rejected | 45 | 8 |
| Total | 90 | 10 |
|---|---|---|
| Percentage of qualified students admitted: 45/90 = 50% Percentage of unqualified students rejected: 8/10 = 80% Total percentage of Lilliputian students admitted: (45+2)/100 = 47% |||

**Table 4.** Brobdingnagian applicants (10% are qualified):

|   | Qualified | Unqualified |
| Admitted | 5 | 18 |
| Rejected | 5 | 72 |
| Total | 10 | 90 |
|---|---|---|
| Percentage of qualified students admitted: 5/10 = 50% Percentage of unqualified students rejected: 72/90 = 80% Total percentage of Brobdingnagian students admitted: (5+18)/100 = 23% |||

Equalized odds is satisfied because qualified Lilliputian and Brobdingnagian
students both have a 50% chance of being admitted, and unqualified Lilliputian
and Brobdingnagian have an 80% chance of being rejected.

> [!NOTE]
> **Note:** While equalized odds is satisfied here, [**demographic parity**](https://developers.google.com/machine-learning/glossary.md.txt#demographic_parity) is *not satisfied*. Lilliputian and Brobdingnagian students are admitted to Glubbdubdrib University at different rates; 47% of Lilliputian students are admitted, and 23% of Brobdingnagian students are admitted.

Equalized odds is formally defined in
["Equality of
Opportunity in Supervised Learning"](https://arxiv.org/pdf/1610.02413.pdf) as follows:
"predictor Ŷ satisfies equalized odds with respect
to protected attribute A and outcome Y if Ŷ and A are independent,
conditional on Y."

> [!NOTE]
> **Note:** Contrast equalized odds with the more relaxed [**equality of opportunity**](https://developers.google.com/machine-learning/glossary.md.txt#equality_of_opportunity) metric.


## Estimator

#TensorFlow

<br />

A deprecated TensorFlow API. Use [**tf.keras**](https://developers.google.com/machine-learning/glossary.md.txt#tf.keras) instead
of Estimators.


## evals

#generativeAI #Metric

<br />

Primarily used as an abbreviation for [**LLM evaluations**](https://developers.google.com/machine-learning/glossary.md.txt#LLM-evaluations).
More broadly, **evals** is an abbreviation for any form of
[**evaluation**](https://developers.google.com/machine-learning/glossary.md.txt#evaluation).


## evaluation

#generativeAI #Metric

<br />

The process of measuring a model's quality or comparing different models
against each other.

To evaluate a [**supervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning)
model, you typically judge it against a [**validation set**](https://developers.google.com/machine-learning/glossary.md.txt#validation_set)
and a [**test set**](https://developers.google.com/machine-learning/glossary.md.txt#test_set). [**Evaluating a LLM**](https://developers.google.com/machine-learning/glossary.md.txt#LLM-evaluations)
typically involves broader quality and safety assessments.


## evaluator agent

#agent

<br />

An agent that assesses another agent's results before those results are
finalized. You can imagine one agent as manufacturing a product and a
separate agent---the evaluator agent---testing that product before it is
released.

**Critic** is a synonym for evaluator agent.


## exact match

#Metric

<br />

An all-or-nothing metric in which the model's output either matches
[**ground truth**](https://developers.google.com/machine-learning/glossary.md.txt#ground-truth) or the [**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference-text)
exactly or it doesn't. For example, if ground truth is *orange* , the only
model output that satisfies exact match is *orange*.

Exact match can also evaluate models whose output is a sequence
(a ranked list of items). In general, exact match requires the generated
ranked list to exactly match ground truth; that is, each item
in both lists must be in the same order. That said, if ground truth
consists of *multiple* correct sequences, then exact match only requires
model's output matches *one* of the correct sequences.


## example

#fundamentals

<br />

The values of one row of [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) and possibly
a [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label). Examples in
[**supervised learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning) fall into two
general categories:

- A [**labeled example**](https://developers.google.com/machine-learning/glossary.md.txt#labeled_example) consists of one or more features and a label. Labeled examples are used during training.
- An [**unlabeled example**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example) consists of one or more features but no label. Unlabeled examples are used during inference.

For instance, suppose you are training a model to determine the influence
of weather conditions on student test scores. Here are three labeled examples:

| Features ||| Label |
| Temperature | Humidity | Pressure | Test score |
|---|---|---|---|
| 15 | 47 | 998 | Good |
| 19 | 34 | 1020 | Excellent |
| 18 | 92 | 1012 | Poor |

Here are three unlabeled examples:

| Temperature | Humidity | Pressure |   |
|---|---|---|---|
| 12 | 62 | 1014 |   |
| 21 | 47 | 1017 |   |
| 19 | 41 | 1021 |   |

The row of a [**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) is typically the raw source for an example.
That is, an example typically consists of a subset of the columns in
the dataset. Furthermore, the features in an example can also include
[**synthetic features**](https://developers.google.com/machine-learning/glossary.md.txt#synthetic_feature), such as
[**feature crosses**](https://developers.google.com/machine-learning/glossary.md.txt#feature_cross).

See [Supervised Learning](https://developers.google.com/machine-learning/intro-to-ml/supervised.md.txt) in
the Introduction to Machine Learning course for more information.


## experience replay

<br />

In reinforcement learning, a [**DQN**](https://developers.google.com/machine-learning/glossary.md.txt#deep_q-network) technique used to
reduce temporal correlations in training data. The [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent)
stores state transitions in a [**replay buffer**](https://developers.google.com/machine-learning/glossary.md.txt#replay_buffer), and then
samples transitions from the replay buffer to create training data.


## experimenter's bias

#responsible

<br />

See [**confirmation bias**](https://developers.google.com/machine-learning/glossary.md.txt#confirmation_bias).


## exploding gradient problem

<br />

The tendency for [**gradients**](https://developers.google.com/machine-learning/glossary.md.txt#gradient) in
[**deep neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#deep_neural_network) (especially
[**recurrent neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#recurrent_neural_network)) to become
surprisingly steep (high). Steep gradients often cause very large updates
to the [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) of each [**node**](https://developers.google.com/machine-learning/glossary.md.txt#node) in a
deep neural network.

Models suffering from the exploding gradient problem become difficult
or impossible to train. [**Gradient clipping**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_clipping)
can mitigate this problem.

Compare to [**vanishing gradient problem**](https://developers.google.com/machine-learning/glossary.md.txt#vanishing_gradient_problem).


## Extreme Summarization (xsum)

#Metric

<br />

A dataset for evaluating an LLM's ability to summarize a single document.
Each entry in the dataset consists of:

- A document authored by the British Broadcasting Corporation (BBC).
- A one-sentence summary of that document.

For details, see
[Don't Give Me the Details, Just the Summary! Topic-Aware Convolutional Neural Networks for Extreme Summarization](https://arxiv.org/abs/1808.08745).


## F

<br />


## F~1~

#Metric

<br />

A "roll-up" [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification) metric that
relies on both [**precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision) and [**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall).
Here is the formula:
$$F{_1} = \\frac{\\text{2 \* precision \* recall}} {\\text{precision + recall}}$$

#### Click the icon to see examples.

Suppose precision and recall have the following values:

- precision = 0.6
- recall = 0.4

You calculate F~1~ as follows:
$$F{_1} = \\frac{\\text{2 \* 0.6 \* 0.4}} {\\text{0.6 + 0.4}} = 0.48$$

When precision and recall are fairly similar (as in the preceding example),
F~1~ is close to their mean. When precision and recall differ
significantly, F~1~ is closer to the lower value. For example:

- precision = 0.9
- recall = 0.1

$$F{_1} = \\frac{\\text{2 \* 0.9 \* 0.1}} {\\text{0.9 + 0.1}} = 0.18$$

*** ** * ** ***


## factuality

#generativeAI

<br />

Within the ML world, a property describing a model whose output is based
on reality. Factuality is a concept rather than a metric.
For example, suppose you send the following [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt)
to a [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model):
> What is the chemical formula for table salt?

A model optimizing factuality would respond:
> NaCl

It is tempting to assume that all models should be based on factuality.
However, some prompts, such as the following, should cause a generative AI model
to optimize *creativity* rather than *factuality*.
> Tell me a limerick about an astronaut and a caterpillar.

It is unlikely that the resulting limerick would be based on reality.

Contrast with [**groundedness**](https://developers.google.com/machine-learning/glossary.md.txt#groundedness).


## fairness constraint

#responsible Applying a constraint to an algorithm to ensure one or more definitions of fairness are satisfied. Examples of fairness constraints include:

<br />

- [**Post-processing**](https://developers.google.com/machine-learning/glossary.md.txt#post-processing) your model's output.
- Altering the [**loss function**](https://developers.google.com/machine-learning/glossary.md.txt#loss) to incorporate a penalty for violating a [**fairness metric**](https://developers.google.com/machine-learning/glossary.md.txt#fairness_metric).
- Directly adding a mathematical constraint to an optimization problem.


## fairness metric

#responsible #Metric

<br />

A mathematical definition of "fairness" that is measurable.
Some commonly used fairness metrics include:

- [**equalized odds**](https://developers.google.com/machine-learning/glossary.md.txt#equalized_odds)
- [**predictive parity**](https://developers.google.com/machine-learning/glossary.md.txt#predictive_parity)
- [**counterfactual fairness**](https://developers.google.com/machine-learning/glossary.md.txt#counterfactual_fairness)
- [**demographic parity**](https://developers.google.com/machine-learning/glossary.md.txt#demographic_parity)

Many fairness metrics are mutually exclusive; see
[**incompatibility of fairness metrics**](https://developers.google.com/machine-learning/glossary.md.txt#incompatibility_of_fairness_metrics).


## false negative (FN)

#fundamentals #Metric

<br />

An example in which the model mistakenly predicts the
[**negative class**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class). For example, the model
predicts that a particular email message is *not spam*
(the negative class), but that email message *actually is spam*.


## false negative rate

#Metric

<br />

The proportion of actual positive examples for which the model mistakenly
predicted the negative class. The following formula calculates the false
negative rate:
$$\\text{false negative rate} = \\frac{\\text{false negatives}}{\\text{false negatives} + \\text{true positives}}$$

See [Thresholds and the confusion
matrix](https://developers.google.com/machine-learning/crash-course/classification/thresholding)
in Machine Learning Crash Course for more information.


## false positive (FP)

#fundamentals #Metric

<br />

An example in which the model mistakenly predicts the
[**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class). For example, the model predicts
that a particular email message is *spam* (the positive class), but that
email message is *actually not spam*.

See [Thresholds and the confusion
matrix](https://developers.google.com/machine-learning/crash-course/classification/thresholding)
in Machine Learning Crash Course for more information.


## false positive rate (FPR)

#fundamentals #Metric

<br />

The proportion of actual negative examples for which the model mistakenly
predicted the positive class. The following formula calculates the false
positive rate:
$$\\text{false positive rate} = \\frac{\\text{false positives}}{\\text{false positives} + \\text{true negatives}}$$

The false positive rate is the x-axis in an [**ROC curve**](https://developers.google.com/machine-learning/glossary.md.txt#ROC).

See [Classification: ROC and
AUC](https://developers.google.com/machine-learning/crash-course/classification/roc-and-auc)
in Machine Learning Crash Course for more information.


## fast decay

#generativeAI

<br />

A [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) technique to improve the performance of
[**LLMs**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model). Fast decay involves rapidly decreasing
the [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate) during training.
This strategy helps prevent the model from [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting) to
the training data, and improves [**generalization**](https://developers.google.com/machine-learning/glossary.md.txt#generalization).


## feature

#fundamentals

<br />

An input variable to a machine learning model. An [**example**](https://developers.google.com/machine-learning/glossary.md.txt#example)
consists of one or more features. For instance, suppose you are training a
model to determine the influence of weather conditions on student test scores.
The following table shows three examples, each of which contains
three features and one label:

| Features ||| Label |
| Temperature | Humidity | Pressure | Test score |
|---|---|---|---|
| 15 | 47 | 998 | 92 |
| 19 | 34 | 1020 | 84 |
| 18 | 92 | 1012 | 87 |

Contrast with [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label).

See [Supervised Learning](https://developers.google.com/machine-learning/intro-to-ml/supervised.md.txt)
in the Introduction to Machine Learning course for more information.


## feature cross

#fundamentals

<br />

A [**synthetic feature**](https://developers.google.com/machine-learning/glossary.md.txt#synthetic_feature) formed by "crossing"
[**categorical**](https://developers.google.com/machine-learning/glossary.md.txt#categorical_data) or [**bucketed**](https://developers.google.com/machine-learning/glossary.md.txt#bucketing) features.

For example, consider a "mood forecasting" model that represents
temperature in one of the following four buckets:

- `freezing`
- `chilly`
- `temperate`
- `warm`

And represents wind speed in one of the following three buckets:

- `still`
- `light`
- `windy`

Without feature crosses, the linear model trains independently on each of the
preceding seven various buckets. So, the model trains on, for example,
`freezing` independently of the training on, for example,
`windy`.

Alternatively, you could create a feature cross of temperature and
wind speed. This synthetic feature would have the following 12 possible
values:

- `freezing-still`
- `freezing-light`
- `freezing-windy`
- `chilly-still`
- `chilly-light`
- `chilly-windy`
- `temperate-still`
- `temperate-light`
- `temperate-windy`
- `warm-still`
- `warm-light`
- `warm-windy`

Thanks to feature crosses, the model can learn mood differences
between a `freezing-windy` day and a `freezing-still` day.

If you create a synthetic feature from two features that each have a lot of
different buckets, the resulting feature cross will have a huge number
of possible combinations. For example, if one feature has 1,000 buckets and
the other feature has 2,000 buckets, the resulting feature cross has 2,000,000
buckets.

Formally, a cross is a
[Cartesian product](https://wikipedia.org/wiki/Cartesian_product).

Feature crosses are mostly used with linear models and are rarely used
with neural networks.

See [Categorical data: Feature
crosses](https://developers.google.com/machine-learning/crash-course/categorical-data/feature-crosses)
in Machine Learning Crash Course for more information.


## feature engineering

#fundamentals #TensorFlow

<br />

A process that involves the following steps:

1. Determining which [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) might be useful in training a model.
2. Converting raw data from the dataset into efficient versions of those features.

For example, you might determine that `temperature` might be a useful
feature. Then, you might experiment with [**bucketing**](https://developers.google.com/machine-learning/glossary.md.txt#bucketing)
to optimize what the model can learn from different `temperature` ranges.

Feature engineering is sometimes called
[**feature extraction**](https://developers.google.com/machine-learning/glossary.md.txt#feature_extraction) or
[**featurization**](https://developers.google.com/machine-learning/glossary.md.txt#featurization).

#### Click the icon for additional notes about TensorFlow.


In TensorFlow, feature engineering often means converting raw log file
entries to [**tf.Example**](https://developers.google.com/machine-learning/glossary.md.txt#tf.Example) protocol buffers.
See also
[tf.Transform](https://github.com/tensorflow/transform).

*** ** * ** ***

See [Numerical data: How a model ingests data using feature
vectors](https://developers.google.com/machine-learning/crash-course/numerical-data/feature-vectors)
in Machine Learning Crash Course for more information.


## feature extraction

<br />

Overloaded term having either of the following definitions:

- Retrieving intermediate feature representations calculated by an [**unsupervised**](https://developers.google.com/machine-learning/glossary.md.txt#unsupervised_machine_learning) or [**pre-trained model**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model) (for example, [**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer) values in a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network)) for use in another model as input.
- Synonym for [**feature engineering**](https://developers.google.com/machine-learning/glossary.md.txt#feature_engineering).


## feature importances

#df #Metric

<br />

Synonym for [**variable importances**](https://developers.google.com/machine-learning/glossary.md.txt#variable-importances).


## feature set

#fundamentals

<br />

The group of [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) your machine learning
[**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) trains on.
For example, a simple feature set for a model that predicts housing prices
might consist of postal code, property size, and property condition.


## feature spec

#TensorFlow

<br />

Describes the information required to extract [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) data
from the [**tf.Example**](https://developers.google.com/machine-learning/glossary.md.txt#tf.Example) protocol buffer. Because the
tf.Example protocol buffer is just a container for data, you must specify
the following:

- The data to extract (that is, the keys for the features)
- The data type (for example, float or int)
- The length (fixed or variable)


## feature vector

#fundamentals

<br />

The array of [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) values comprising an
[**example**](https://developers.google.com/machine-learning/glossary.md.txt#example). The feature vector is input during
[**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) and during [**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference).
For example, the feature vector for a model with two discrete features
might be:

```
[0.92, 0.56]
```


![Four layers: an input layer, two hidden layers, and one output layer.
The input layer contains two nodes, one containing the value
0.92 and the other containing the value 0.56.](https://developers.google.com/static/machine-learning/glossary/images/FeatureVector.png)

Each example supplies different values for the feature vector, so the
feature vector for the next example could be something like:

```
[0.73, 0.49]
```

[**Feature engineering**](https://developers.google.com/machine-learning/glossary.md.txt#feature_engineering) determines how to represent
features in the feature vector. For example, a binary categorical feature with
five possible values might be represented with
[**one-hot encoding**](https://developers.google.com/machine-learning/glossary.md.txt#one-hot_encoding). In this case, the portion of the
feature vector for a particular example would consist of four zeroes and
a single 1.0 in the third position, as follows:

```
[0.0, 0.0, 1.0, 0.0, 0.0]
```

As another example, suppose your model consists of three features:

- a binary categorical feature with *five* possible values represented with one-hot encoding; for example: `[0.0, 1.0, 0.0, 0.0, 0.0]`
- another binary categorical feature with *three* possible values represented with one-hot encoding; for example: `[0.0, 0.0, 1.0]`
- a floating-point feature; for example: `8.3`.

In this case, the feature vector for each example would be represented
by *nine* values. Given the example values in the preceding list, the
feature vector would be:

```
0.0
1.0
0.0
0.0
0.0
0.0
0.0
1.0
8.3
```

See [Numerical data: How a model ingests data using feature
vectors](https://developers.google.com/machine-learning/crash-course/numerical-data/feature-vectors)
in Machine Learning Crash Course for more information.


## featurization

<br />

The process of extracting [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) from an input source,
such as a document or video, and mapping those features into a
[**feature vector**](https://developers.google.com/machine-learning/glossary.md.txt#feature_vector).

Some ML experts use featurization as a synonym for
[**feature engineering**](https://developers.google.com/machine-learning/glossary.md.txt#feature_engineering) or
[**feature extraction**](https://developers.google.com/machine-learning/glossary.md.txt#feature_extraction).


## federated learning

<br />

A distributed machine learning approach that [**trains**](https://developers.google.com/machine-learning/glossary.md.txt#training)
machine learning [**models**](https://developers.google.com/machine-learning/glossary.md.txt#model) using decentralized
[**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) residing on devices such as smartphones.
In federated learning, a subset of devices downloads the current model
from a central coordinating server. The devices use the examples stored
on the devices to make improvements to the model. The devices then upload
the model improvements (but not the training examples) to the coordinating
server, where they are aggregated with other updates to yield an improved
global model. After the aggregation, the model updates computed by devices
are no longer needed, and can be discarded.

Since the training examples are never uploaded, federated learning follows the
privacy principles of focused data collection and data minimization.

See the [Federated Learning comic](https://federated.withgoogle.com)
(yes, a comic) for more details.


## feedback

#agent

<br />

A stage in an [**agentic loop**](https://developers.google.com/machine-learning/glossary.md.txt#agentic-loop) in which the
agent evaluates the action taken during the [**act**](https://developers.google.com/machine-learning/glossary.md.txt#act) stage.
For example, if the agent sent an API request during the act stage,
the feedback stage might determine whether the API response
was successful.


## feedback loop

#fundamentals

<br />

In machine learning, a situation in which a model's predictions influence the
training data for the same model or another model. For example, a model that
recommends movies will influence the movies that people see, which will then
influence subsequent movie recommendation models.

See [Production ML systems: Questions to
ask](https://developers.google.com/machine-learning/crash-course/production-ml-systems/questions)
in Machine Learning Crash Course for more information.


## feedforward neural network (FFN)

<br />

A neural network without cyclic or recursive connections. For example,
traditional [**deep neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#deep_neural_network) are
feedforward neural networks. Contrast with [**recurrent neural
networks**](https://developers.google.com/machine-learning/glossary#recurrent_neural_network), which are cyclic.


## few-shot learning

<br />

A machine learning approach, often used for object classification,
designed to train effective [**classification models**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model)
from only a small number of training examples.

See also [**one-shot learning**](https://developers.google.com/machine-learning/glossary.md.txt#one-shot_learning) and
[**zero-shot learning**](https://developers.google.com/machine-learning/glossary.md.txt#zero-shot-learning).


## few-shot prompting

#generativeAI

<br />

A [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) that contains more than one (a "few") example
demonstrating how the [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model)
should respond. For example, the following lengthy prompt contains two
examples showing a large language model how to answer a query.

| Parts of one prompt | Notes |
|---|---|
| What is the official currency of the specified country? | The question you want the LLM to answer. |
| France: EUR | One example. |
| United Kingdom: GBP | Another example. |
| India: | The actual query. |

Few-shot prompting generally produces more desirable results than
[**zero-shot prompting**](https://developers.google.com/machine-learning/glossary.md.txt#zero-shot-prompting) and
[**one-shot prompting**](https://developers.google.com/machine-learning/glossary.md.txt#one-shot-prompting). However, few-shot prompting
requires a lengthier prompt.

Few-shot prompting is a form of [**few-shot learning**](https://developers.google.com/machine-learning/glossary.md.txt#few-shot_learning)
applied to [**prompt-based learning**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-based-learning).

See [Prompt
engineering](https://developers.google.com/machine-learning/crash-course/llm/tuning#prompt_engineering)
in Machine Learning Crash Course for more information.


## Fiddle

<br />

A Python-first [**configuration**](https://developers.google.com/machine-learning/glossary.md.txt#configuration) library that sets the
values of functions and classes without invasive code or infrastructure.
In the case of [**Pax**](https://developers.google.com/machine-learning/glossary.md.txt#pax)---and other ML codebases---these functions and
classes represent [**models**](https://developers.google.com/machine-learning/glossary.md.txt#model) and [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training)
[**hyperparameters**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter).

[Fiddle](https://github.com/google/fiddle)
assumes that machine learning codebases are typically divided into:

- Library code, which defines the layers and optimizers.
- Dataset "glue" code, which calls the libraries and wires everything together.

Fiddle captures the call structure of the glue code in an unevaluated and
mutable form.


## fine-tuning

#generativeAI

<br />

A second, task-specific training pass performed on a
[**pre-trained model**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model) to refine its parameters for a
specific use case. For example, the full training sequence for some
[**large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) is as follows:

1. **Pre-training:** Train a large language model on a vast *general* dataset, such as all the English language Wikipedia pages.
2. **Fine-tuning:** Train the pre-trained model to perform a *specific* task, such as responding to medical queries. Fine-tuning typically involves hundreds or thousands of examples focused on the specific task.

As another example, the full training sequence for a large image model is as
follows:

1. **Pre-training:** Train a large image model on a vast *general* image dataset, such as all the images in Wikimedia commons.
2. **Fine-tuning:** Train the pre-trained model to perform a *specific* task, such as generating images of orcas.

Fine-tuning can entail any combination of the following strategies:

- Modifying *all* of the pre-trained model's existing [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter). This is sometimes called **full fine-tuning**.
- Modifying only *some* of the pre-trained model's existing parameters (typically, the layers closest to the [**output layer**](https://developers.google.com/machine-learning/glossary.md.txt#output_layer)), while keeping other existing parameters unchanged (typically, the layers closest to the [**input layer**](https://developers.google.com/machine-learning/glossary.md.txt#input-layer)). See [**parameter-efficient tuning**](https://developers.google.com/machine-learning/glossary.md.txt#parameter-efficient-tuning).
- Adding more layers, typically on top of the existing layers closest to the output layer.

Fine-tuning is a form of [**transfer learning**](https://developers.google.com/machine-learning/glossary.md.txt#transfer_learning).
As such, fine-tuning might use a different loss function or a different model
type than those used to train the pre-trained model. For example, you could
fine-tune a pre-trained large image model to produce a regression model that
returns the number of birds in an input image.

Compare and contrast fine-tuning with the following terms:

- [**distillation**](https://developers.google.com/machine-learning/glossary.md.txt#distillation)
- [**prompt-based learning**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-based-learning)

See [Fine-tuning](https://developers.google.com/machine-learning/crash-course/llm/tuning.md.txt#fine-tuning)
in Machine Learning Crash Course for more information.


## Flash model

#generativeAI

<br />

A family of relatively small [**Gemini**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini) models optimized for speed
and low [**latency**](https://developers.google.com/machine-learning/glossary.md.txt#latency). Flash models are designed for a wide
range of applications where quick responses and high throughput are crucial.


## Flax

<br />

A high-performance open-source
[library](https://github.com/google/flax) for
deep learning built on top of [**JAX**](https://developers.google.com/machine-learning/glossary.md.txt#JAX). Flax provides functions
for [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) [**neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#neural-network), as well
as methods for evaluating their performance.


## Flaxformer

<br />

An open-source [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#transformer)
[library](https://github.com/google/flaxformer),
built on [**Flax**](https://developers.google.com/machine-learning/glossary.md.txt#flax), designed primarily for natural language processing
and multimodal research.


## forget gate

<br />

The portion of a [**Long Short-Term Memory**](https://developers.google.com/machine-learning/glossary.md.txt#Long_Short-Term_Memory)
cell that regulates the flow of information through the cell.
Forget gates maintain context by deciding which information to discard
from the cell state.


## foundation model

#generativeAI #Metric

<br />

A very large [**pre-trained model**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model) trained on an enormous
and diverse [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training-set). A foundation model can do both
of the following:

- Respond well to a wide range of requests.
- Serve as a [**base model**](https://developers.google.com/machine-learning/glossary.md.txt#base-model) for additional [**fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning) or other customization.

In other words, a foundation model is already very capable in a general sense
but can be further customized to become even more useful for a specific task.


## fraction of successes

#generativeAI #Metric

<br />

A metric for evaluating an ML model's [**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text).
The fraction of successes is the number of "successful" generated text
outputs divided by the total number of generated text outputs. For example,
if a [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) generated 10 blocks
of code, five of which were successful, then the fraction of successes
would be 50%.

Although fraction of successes is broadly useful throughout statistics,
within ML, this metric is primarily useful for measuring verifiable tasks
like code generation or math problems.


## full softmax

<br />

Synonym for [**softmax**](https://developers.google.com/machine-learning/glossary.md.txt#softmax).

Contrast with [**candidate sampling**](https://developers.google.com/machine-learning/glossary.md.txt#candidate_sampling).

See [Neural networks: Multi-class
classification](https://developers.google.com/machine-learning/crash-course/neural-networks/multi-class)
in Machine Learning Crash Course for more information.


## fully connected layer

<br />

A [**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer) in which each [**node**](https://developers.google.com/machine-learning/glossary.md.txt#node) is
connected to *every* node in the subsequent hidden layer.

A fully connected layer is also known as a [**dense layer**](https://developers.google.com/machine-learning/glossary.md.txt#dense_layer).


## function transformation

<br />

A function that takes a function as input and returns a transformed function
as output. [**JAX**](https://developers.google.com/machine-learning/glossary.md.txt#JAX) uses function transformations.


## G

<br />


## GAN

<br />

Abbreviation for [**generative adversarial
network**](https://developers.google.com/machine-learning/glossary#generative_adversarial_network).


## Gemini

#generativeAI

<br />

The ecosystem comprising Google's most advanced AI. Elements of this ecosystem
include:

- Various [**Gemini models**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini-models).
- The interactive conversational interface to a Gemini model. Users type prompts and Gemini responds to those prompts.
- Various Gemini APIs.
- Various business products based on Gemini models; for example, [Gemini for Google Cloud](https://cloud.google.com/products/gemini).


## Gemini models

#generativeAI #agent

<br />

Google's state-of-the-art [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer)-based
[**multimodal models**](https://developers.google.com/machine-learning/glossary.md.txt#multimodal-model). Gemini models are specifically
designed to integrate with [**agents**](https://developers.google.com/machine-learning/glossary.md.txt#agent).

Users can interact with Gemini models in a variety of ways, including through
an interactive dialog interface and through SDKs.


## Gemma

#generativeAI

<br />

A family of lightweight open models built from the same
research and technology used to create the [**Gemini**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini) models. Several
different Gemma models are available, each providing different features, such as
vision, code, and instruction following. See [Gemma](https://ai.google.dev/gemma)
for details.


## GenAI or genAI

#generativeAI

<br />

Abbreviation for [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-ai).


## generalization

#fundamentals

<br />

A [**model's**](https://developers.google.com/machine-learning/glossary.md.txt#model) ability to make correct predictions on new,
previously unseen data. A model that can generalize is the opposite
of a model that is [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting).

#### Click the icon for additional notes.


You train a model on the examples in the training set. Consequently, the
model learns the peculiarities of the data in the training set. Generalization
essentially asks whether your model can make good predictions on examples
that are *not* in the training set.


To encourage generalization,
[**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization) helps a model train
less exactly to the peculiarities of the data in the training set.

*** ** * ** ***

See [Generalization](https://developers.google.com/machine-learning/crash-course/overfitting/generalization.md.txt)
in Machine Learning Crash Course for more information.


## generalization curve

#fundamentals

<br />

A plot of both [**training loss**](https://developers.google.com/machine-learning/glossary.md.txt#training-loss) and
[**validation loss**](https://developers.google.com/machine-learning/glossary.md.txt#validation-loss) as a function of the number of
[**iterations**](https://developers.google.com/machine-learning/glossary.md.txt#iteration).

A generalization curve can help you detect possible
[**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting). For example, the following
generalization curve suggests overfitting because validation loss
ultimately becomes significantly higher than training loss.


![A Cartesian graph in which the y-axis is labeled loss and the x-axis
is labeled iterations. Two plots appear. One plots shows the
training loss and the other shows the validation loss.
The two plots start off similarly, but the training loss eventually
dips far lower than the validation loss.](https://developers.google.com/static/machine-learning/glossary/images/GeneralizationCurveSmooth.png)

See [Generalization](https://developers.google.com/machine-learning/crash-course/overfitting/generalization.md.txt)
in Machine Learning Crash Course for more information.


## generalized linear model

<br />

A generalization of [**least squares regression**](https://developers.google.com/machine-learning/glossary.md.txt#least_squares_regression)
models, which are based on
[Gaussian
noise](https://wikipedia.org/wiki/Gaussian_noise), to other
types of models based on other types of noise, such as
[Poisson noise](https://wikipedia.org/wiki/Shot_noise)
or
categorical noise. Examples of generalized linear models include:

- [**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression)
- multi-class regression
- least squares regression

The parameters of a generalized linear model can be found through
[**convex optimization**](https://developers.google.com/machine-learning/glossary.md.txt#convex_optimization).

Generalized linear models exhibit the following properties:

- The average prediction of the optimal least squares regression model is equal to the average label on the training data.
- The average probability predicted by the optimal logistic regression model is equal to the average label on the training data.

The power of a generalized linear model is limited by its features. Unlike
a deep model, a generalized linear model cannot "learn new features."


## generated text

#generativeAI

<br />

In general, the text that an ML model outputs. When evaluating large
language models, some metrics compare generated text against
[**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference-text). For example, suppose you are
trying to determine how effectively an ML model translates from French
to Dutch. In this case:

- The *generated text* is the Dutch translation that the ML model outputs.
- The *reference text* is the Dutch translation that a human translator (or software) creates.

Note that some evaluation strategies don't involve reference text.


## generative adversarial network (GAN)

<br />

A system to create new data in which a [**generator**](https://developers.google.com/machine-learning/glossary.md.txt#generator) creates
data and a [**discriminator**](https://developers.google.com/machine-learning/glossary.md.txt#discriminator) determines whether that
created data is valid or invalid.

See the [Generative Adversarial Networks course](https://developers.google.com/machine-learning/gan.md.txt)
for more information.


## generative agents (simulacra)

#agent

<br />

Agents endowed with unique personas, memories, and routines that simulate
realistic human behavior.

See [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442)
for details.


## generative AI

#generativeAI

<br />

An emerging transformative field with no formal definition.
That said, most experts agree that generative AI models can
create ("generate") content that is all of the following:

- complex
- coherent
- original

Examples of generative AI include:

- [**Large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model), which can generate sophisticated original text and answer questions.
- Image generation model, which can produce unique images.
- Audio and music generation models, which can compose original music or generate realistic speech.
- Video generation models, which can generate original videos.

Some earlier technologies, including [**LSTMs**](https://developers.google.com/machine-learning/glossary.md.txt#Long_Short-Term_Memory)
and [**RNNs**](https://developers.google.com/machine-learning/glossary.md.txt#recurrent_neural_network), can also generate original and
coherent content. Some experts view these earlier technologies as
generative AI, while others feel that true generative AI requires more complex
output than those earlier technologies can produce.

Contrast with [**predictive ML**](https://developers.google.com/machine-learning/glossary.md.txt#predictive-ML).


## generative model

<br />

Practically speaking, a model that does either of the following:

- Creates (generates) new examples from the training dataset. For example, a generative model could create poetry after training on a dataset of poems. The [**generator**](https://developers.google.com/machine-learning/glossary.md.txt#generator) part of a [**generative adversarial network**](https://developers.google.com/machine-learning/glossary.md.txt#generative_adversarial_network) falls into this category.
- Determines the probability that a new example comes from the training set, or was created from the same mechanism that created the training set. For example, after training on a dataset consisting of English sentences, a generative model could determine the probability that new input is a valid English sentence.

A generative model can theoretically discern the distribution of examples
or particular features in a dataset. That is:

```
p(examples)
```

Unsupervised learning models are generative.

Contrast with [**discriminative models**](https://developers.google.com/machine-learning/glossary.md.txt#discriminative_model).


## generator

<br />

The subsystem within a [**generative adversarial
network**](https://developers.google.com/machine-learning/glossary#generative_adversarial_network)
that creates new [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example).

Contrast with [**discriminative model**](https://developers.google.com/machine-learning/glossary.md.txt#discriminative_model).


## gini impurity

#df #Metric

<br />

A metric similar to [**entropy**](https://developers.google.com/machine-learning/glossary.md.txt#entropy). [**Splitters**](https://developers.google.com/machine-learning/glossary.md.txt#splitter)
use values derived from either gini impurity or entropy to compose
[**conditions**](https://developers.google.com/machine-learning/glossary.md.txt#condition) for classification
[**decision trees**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree).
[**Information gain**](https://developers.google.com/machine-learning/glossary.md.txt#information-gain) is derived from entropy.
No universally accepted equivalent term for the metric derived
from gini impurity exists; however, this unnamed metric is just as important as
information gain.

Gini impurity is also called **gini index** , or simply **gini**.

#### Click the icon for mathematical details about gini impurity.

Gini impurity is the probability of misclassifying a new piece of data
taken from the same distribution. The gini impurity of a set with two
possible values "0" and "1" (for example, the labels in a
**[binary classification](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification)** problem)
is calculated from the following formula:


I = 1 - (p^2^ + q^2^) = 1 - (p^2^ + (1-p)^2^)

where:

- I is the gini impurity.
- p is the fraction of "1" examples.
- q is the fraction of "0" examples. Note that q = 1-p

For example, consider the following dataset:

- 100 labels (0.25 of the dataset) contain the value "1"
- 300 labels (0.75 of the dataset) contain the value "0"

Therefore, the gini impurity is:

- p = 0.25
- q = 0.75
- I = 1 - (0.25^2^ + 0.75^2^) = **0.375**

Consequently, a random label from the same dataset would have a 37.5% chance
of being misclassified, and a 62.5% chance of being properly classified.

A perfectly balanced label (for example, 200 "0"s and 200 "1"s) would have a
gini impurity of 0.5. A highly
[**imbalanced**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set) label would have a
gini impurity close to 0.0.

*** ** * ** ***


## golden dataset

<br />

A set of manually curated data that captures [**ground truth**](https://developers.google.com/machine-learning/glossary.md.txt#ground_truth).
Teams can use one or more golden datasets to evaluate a model's quality.

Some golden datasets capture different subdomains of ground truth. For example,
a golden dataset for image classification might capture lighting conditions
and image resolution.


## golden response

#generativeAI

<br />

A [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response) known to be good. For example, given the following
[**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt):
> 2 + 2

The golden response is hopefully:
> 4

> [!NOTE]
> **Note:** Some organizations define additional terms such as *silver response* and *platinum response* for responses of lower or higher quality, respectively, than the golden response. For example, an organization might use *platinum
> response* to indicate a golden response generated by an expert and then further vetted by other experts.

#### Click here for notes about golden response and reference text.


Some evaluation metrics, such as [**ROUGE**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE), compare
[**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference-text) to a model's
[**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text).
When there is a single right answer to a prompt, the golden response typically
serves as the reference text.


Some prompts have [**no one right answer**](https://developers.google.com/machine-learning/glossary.md.txt#no-one-right-answer).
For example, the prompt *Summarize this document* would likely have many
right answers. For such prompts, reference text is often impractical because
a model can generate a very wide range of possible summaries. However, a golden
response might be helpful in this situation. For example, a golden response
containing a good document summary can help train an
[**autorater**](https://developers.google.com/machine-learning/glossary/autorater-evaluation) to discover patterns of good
document summaries.

*** ** * ** ***


## Google AI Studio

<br />

A Google tool providing a user-friendly interface
for experimenting with and building applications using Google's
[**large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model).
See the [Google AI Studio home page](https://aistudio.google.com)
for details.


## GPT (Generative Pre-trained Transformer)

#generativeAI

<br />

A family of [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer)-based
[**large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) developed by
[OpenAI](https://openai.com/).

GPT variants can apply to multiple [**modalities**](https://developers.google.com/machine-learning/glossary.md.txt#modality), including:

- image generation (for example, ImageGPT)
- text-to-image generation (for example, [DALL-E](https://openai.com/blog/dall-e/)).


## gradient

<br />

The vector of [**partial derivatives**](https://developers.google.com/machine-learning/glossary.md.txt#partial_derivative) with respect to
all of the independent variables. In machine learning, the gradient is
the vector of partial derivatives of the model function. The gradient points
in the direction of steepest ascent.


## gradient accumulation

<br />

A [**backpropagation**](https://developers.google.com/machine-learning/glossary.md.txt#backpropagation) technique that updates the
[**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) only *once per epoch* rather than once per
iteration. After processing each [**mini-batch**](https://developers.google.com/machine-learning/glossary.md.txt#mini-batch), gradient
accumulation simply updates a running total of gradients. Then, after
processing the last mini-batch in the epoch, the system finally updates
the parameters based on the total of all gradient changes.

Gradient accumulation is useful when the [**batch size**](https://developers.google.com/machine-learning/glossary.md.txt#batch_size) is
very large compared to the amount of available memory for training.
When memory is an issue, the natural tendency is to reduce batch size.
However, reducing the batch size in normal backpropagation *increases*
the number of parameter updates. Gradient accumulation enables the model
to avoid memory issues but still train efficiently.


## gradient boosted (decision) trees (GBT)

#df

<br />

A type of [**decision forest**](https://developers.google.com/machine-learning/glossary.md.txt#decision-forest) in which:

- [**Training**](https://developers.google.com/machine-learning/glossary.md.txt#training) relies on [**gradient boosting**](https://developers.google.com/machine-learning/glossary.md.txt#gradient-boosting).
- The weak model is a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree).

See [Gradient Boosted Decision
Trees](https://developers.google.com/machine-learning/decision-forests/intro-to-gbdt) in the
Decision Forests course for more information.


## gradient boosting

#df

<br />

A training algorithm where weak models are trained to iteratively
improve the quality (reduce the loss) of a strong model. For example,
a weak model could be a linear or small decision tree model.
The strong model becomes the sum of all the previously trained weak models.

In the simplest form of gradient boosting, at each iteration, a weak model
is trained to predict the loss gradient of the strong model. Then, the
strong model's output is updated by subtracting the predicted gradient,
similar to [**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent).
$$F_{0} = 0$$ $$F_{i+1} = F_i - \\xi f_i $$

where:

- $F_{0}$ is the starting strong model.
- $F_{i+1}$ is the next strong model.
- $F_{i}$ is the current strong model.
- $\\xi$ is a value between 0.0 and 1.0 called [**shrinkage**](https://developers.google.com/machine-learning/glossary.md.txt#shrinkage), which is analogous to the [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate) in gradient descent.
- $f_{i}$ is the weak model trained to predict the loss gradient of $F_{i}$.

Modern variations of gradient boosting also include the second derivative
(Hessian) of the loss in their computation.

[**Decision trees**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree) are commonly used as weak models in
gradient boosting. See
[**gradient boosted (decision) trees**](https://developers.google.com/machine-learning/glossary.md.txt#gbt).


## gradient clipping

<br />

A commonly used mechanism to mitigate the
[**exploding gradient problem**](https://developers.google.com/machine-learning/glossary.md.txt#exploding_gradient_problem) by artificially
limiting (clipping) the maximum value of gradients when using
[**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent) to [**train**](https://developers.google.com/machine-learning/glossary.md.txt#training) a model.


## gradient descent

#fundamentals

<br />

A mathematical technique to minimize [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss).
Gradient descent iteratively adjusts
[**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) and [**biases**](https://developers.google.com/machine-learning/glossary.md.txt#bias),
gradually finding the best combination to minimize loss.

Gradient descent is older---much, much older---than machine learning.

See the [Linear regression: Gradient
descent](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent)
in Machine Learning Crash Course for more information.


## graph

#TensorFlow

<br />

In TensorFlow, a computation specification. Nodes in the graph
represent operations. Edges are directed and represent passing the result
of an operation (a [**Tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor)) as an
operand to another operation. Use
[**TensorBoard**](https://developers.google.com/machine-learning/glossary.md.txt#TensorBoard) to visualize a graph.


## graph execution

#TensorFlow

<br />

A TensorFlow programming environment in which the program first constructs
a [**graph**](https://developers.google.com/machine-learning/glossary.md.txt#graph) and then executes all or part of that graph. Graph
execution is the default execution mode in TensorFlow 1.x.

Contrast with [**eager execution**](https://developers.google.com/machine-learning/glossary.md.txt#eager_execution).


## greedy policy

<br />

In reinforcement learning, a [**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy) that always chooses the
action with the highest expected [**return**](https://developers.google.com/machine-learning/glossary.md.txt#return).


## groundedness

<br />

A property of a model whose output is based on (is "grounded on") specific
source material. For example, suppose you provide an entire physics textbook as
input ("context") to a [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model).
Then, you prompt that large language model with a physics question.
If the model's [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response) reflects information in that textbook,
then that model is *grounded* on that textbook.

Note that a grounded model is not always a [**factual**](https://developers.google.com/machine-learning/glossary.md.txt#factuality) model.
For example, the input physics textbook could contain mistakes.


## grounding

<br />

The process of basing all or part of an LLM's [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response)
on information retrieved from one or more trusted sources.
For example, suppose a user prompts an LLM for today's weather forecast
in Berlin. The LLM might ground the response on information it gathers
from the European Centre for Medium-Range Weather Forecasts.

[**Retrieval-augmented generation (RAG)**](https://developers.google.com/machine-learning/glossary.md.txt#retrieval-augmented_generation)
is a common grounding technique.


## ground truth

#fundamentals

<br />

Reality.

The thing that actually happened.

For example, consider a [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification)
model that predicts whether a student in their first year of university
will graduate within six years. Ground truth for this model is whether or
not that student actually graduated within six years.

#### Click the icon for additional notes.


We assess model quality against ground truth. However, ground truth
is not always completely, well, truthful. For example, consider the
following examples of potential imperfections in ground truth:

- In the graduation example, are we *certain* that the graduation records for each student are always correct? Is the university's record-keeping flawless?
- Suppose the label is a floating-point value measured by instruments (for example, barometers). How can we be sure that each instrument is calibrated identically or that each reading was taken under the same circumstances?
- If the label is a matter of human opinion, how can we be sure that each human [**rater**](https://developers.google.com/machine-learning/glossary.md.txt#rater) is evaluating events in the same way? To improve consistency, *expert* human raters sometimes intervene.

*** ** * ** ***


## group attribution bias

#responsible

<br />

Assuming that what is true for an individual is also true for everyone
in that group. The effects of group attribution bias can be exacerbated
if a [**convenience sampling**](https://developers.google.com/machine-learning/glossary.md.txt#convenience_sampling)
is used for data collection. In a non-representative sample, attributions
may be made that don't reflect reality.

See also [**out-group homogeneity bias**](https://developers.google.com/machine-learning/glossary.md.txt#out-group_homogeneity_bias)
and [**in-group bias**](https://developers.google.com/machine-learning/glossary.md.txt#in-group_bias). Also, see
[Fairness: Types of bias](https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias.md.txt)
in Machine Learning Crash Course for more information.


## guardrails

<br />

Any software or process that prevents harm to humans or systems.
Harm can take many forms, including preventing data leaks or
unauthorized access, or ensuring that an LLM's [**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response)
don't contain offensive material.


## H

<br />


## hallucination

#generativeAI

<br />

The production of plausible-seeming but factually incorrect output by a
[**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI) model that purports to be making an
assertion about the real world.
For example, a generative AI model that claims that Barack Obama died in 1865
is *hallucinating*.


## hashing

<br />

In machine learning, a mechanism for bucketing
[**categorical data**](https://developers.google.com/machine-learning/glossary.md.txt#categorical_data), particularly when the number
of categories is large, but the number of categories actually appearing
in the dataset is comparatively small.

For example, Earth is home to about 73,000 tree species. You could
represent each of the 73,000 tree species in 73,000 separate categorical
buckets. Alternatively, if only 200 of those tree species actually appear
in a dataset, you could use hashing to divide tree species into
perhaps 500 buckets.

A single bucket could contain multiple tree species. For example, hashing
could place *baobab* and *red maple*---two genetically dissimilar
species---into the same bucket. Regardless, hashing is still a good way to
map large categorical sets into the selected number of buckets. Hashing turns a
categorical feature having a large number of possible values into a much
smaller number of values by grouping values in a
deterministic way.

See [Categorical data: Vocabulary and one-hot
encoding](https://developers.google.com/machine-learning/crash-course/categorical-data/one-hot-encoding)
in Machine Learning Crash Course for more information.


## heuristic

<br />

A simple and quickly implemented solution to a problem. For example,
"With a heuristic, we achieved 86% accuracy. When we switched to a
deep neural network, accuracy went up to 98%."


## hidden layer

#fundamentals

<br />

A layer in a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) between the
[**input layer**](https://developers.google.com/machine-learning/glossary.md.txt#input-layer) (the features) and the
[**output layer**](https://developers.google.com/machine-learning/glossary.md.txt#output_layer) (the prediction).
Each hidden layer consists of one or more [**neurons**](https://developers.google.com/machine-learning/glossary.md.txt#neuron).
For example, the following neural network contains two hidden layers,
the first with three neurons and the second with two neurons:


![Four layers. The first layer is an input layer containing two
features. The second layer is a hidden layer containing three
neurons. The third layer is a hidden layer containing two
neurons. The fourth layer is an output layer. Each feature
contains three edges, each of which points to a different neuron
in the second layer. Each of the neurons in the second layer
contains two edges, each of which points to a different neuron
in the third layer. Each of the neurons in the third layer contain
one edge, each pointing to the output layer.](https://developers.google.com/static/machine-learning/glossary/images/HiddenLayerBigPicture.png)

A [**deep neural network**](https://developers.google.com/machine-learning/glossary.md.txt#deep_neural_network) contains more than one
hidden layer. For example, the preceding illustration is a deep neural
network because the model contains two hidden layers.

See [Neural networks: Nodes and hidden
layers](https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers)
in Machine Learning Crash Course for more information.


## hierarchical clustering

#clustering

<br />

A category of [**clustering**](https://developers.google.com/machine-learning/glossary.md.txt#clustering) algorithms that create a tree
of clusters. Hierarchical clustering is well-suited to hierarchical data,
such as botanical taxonomies. There are two types of hierarchical
clustering algorithms:

- **Agglomerative clustering** first assigns every example to its own cluster, and iteratively merges the closest clusters to create a hierarchical tree.
- **Divisive clustering** first groups all examples into one cluster and then iteratively divides the cluster into a hierarchical tree.

Contrast with [**centroid-based clustering**](https://developers.google.com/machine-learning/glossary.md.txt#centroid_based_clustering).

See [Clustering
algorithms](https://developers.google.com/machine-learning/clustering/clustering-algorithms)
in the Clustering course for more information.


## hill climbing

<br />

An algorithm for iteratively improving ("walking uphill") an ML model until
the model stops improving ("reaches the top of a hill"). The general form
of the algorithm is as follows:

1. Build a starting model.
2. Create new candidate models by making small adjustments to the way you [**train**](https://developers.google.com/machine-learning/glossary.md.txt#training) or [**fine-tune**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning). This might entail working with a slightly different [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training-set) or different hyperparameters.
3. [**Evaluate**](https://developers.google.com/machine-learning/glossary.md.txt#evaluation) the new candidate models and take one of the following actions:
   - If a candidate model outperforms the starting model, then that candidate model becomes the new starting model. In this case, repeat Steps 1, 2, and 3.
   - If no model outperforms the starting model, then you've reached the top of the hill and should stop iterating.

> [!NOTE]
> **Note:** Think of the top of the hill as a *local* maximum that isn't necessarily a *global* maximum. That is, hill climbing can help you find the best model *within your current constraints*. However, you might be able to build an even better model by starting over with a new approach.

See [Deep Learning Tuning Playbook](https://developers.google.com/machine-learning/guides/deep-learning-tuning-playbook.md.txt)
for guidance on hyperparameter tuning. See the Data modules of
[Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) for guidance
on feature engineering.


## hinge loss

#Metric

<br />

A family of [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss) functions for
[**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) designed to find the
[**decision boundary**](https://developers.google.com/machine-learning/glossary.md.txt#decision_boundary) as distant as possible
from each training example,
thus maximizing the margin between examples and the boundary.
[**KSVMs**](https://developers.google.com/machine-learning/glossary.md.txt#KSVMs) use hinge loss (or a related function, such as
squared hinge loss). For binary classification, the hinge loss function
is defined as follows:
$$\\text{loss} = \\text{max}(0, 1 - (y \* y'))$$

where *y* is the true label, either -1 or +1, and *y'* is the raw output
of the [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model):
$$y' = b + w_1x_1 + w_2x_2 + ... w_nx_n$$

Consequently, a plot of hinge loss versus (y \* y') looks as follows:


![A Cartesian plot consisting of two joined line segments. The first
line segment starts at (-3, 4) and ends at (1, 0). The second line
segment begins at (1, 0) and continues indefinitely with a slope
of 0.](https://developers.google.com/static/machine-learning/glossary/images/hinge-loss.svg)


## historical bias

#responsible

<br />

A type of [**bias**](https://developers.google.com/machine-learning/glossary.md.txt#bias_ethics) that already exists in the world and has
made its way into a dataset. These biases have a tendency to reflect existing
cultural stereotypes, demographic inequalities, and prejudices against certain
social groups.

For example, consider a [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) that
predicts whether or not a loan applicant will default on their loan, which was
trained on historical loan-default data from the 1980s from local banks in two
different communities. If past applicants from Community A were six times more
likely to default on their loans than applicants from Community B, the model
might learn a historical bias resulting in the model being less likely to
approve loans in Community A, even if the historical conditions that resulted
in that community's higher default rates were no longer relevant.

See [Fairness: Types of
bias](https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias)
in Machine Learning Crash Course for more information.


## holdout data

<br />

[**Examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) intentionally not used ("held out") during training.
The [**validation dataset**](https://developers.google.com/machine-learning/glossary.md.txt#validation_set) and
[**test dataset**](https://developers.google.com/machine-learning/glossary.md.txt#test_set) are examples of holdout data. Holdout data
helps evaluate your model's ability to generalize to data other than the
data it was trained on. The loss on the holdout set provides a better
estimate of the loss on an unseen dataset than does the loss on the
training set.


## host

#TensorFlow #GoogleCloud

<br />

When training an ML model on [**accelerator chips**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip)
(GPUs or [**TPUs**](https://developers.google.com/machine-learning/glossary.md.txt#TPU)), the part of the system
that controls both of the following:

- The overall flow of the code.
- The extraction and transformation of the input pipeline.

The host typically runs on a CPU, not on an accelerator chip; the
[**device**](https://developers.google.com/machine-learning/glossary.md.txt#device) manipulates [**tensors**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) on the
accelerator chips.


## human evaluation

#generativeAI

<br />

A process in which *people* judge the quality of an ML model's output;
for example, having bilingual people judge the quality of an ML translation
model. Human evaluation is particularly useful for judging models that have
[**no one right answer**](https://developers.google.com/machine-learning/glossary.md.txt#no-one-right-answer).

Contrast with [**automatic evaluation**](https://developers.google.com/machine-learning/glossary.md.txt#automatic_evaluation) and
[**autorater evaluation**](https://developers.google.com/machine-learning/glossary.md.txt#autorater-evaluation).


## human in the loop (HITL)

#generativeAI

<br />

A loosely-defined idiom that could mean either of the following:

- A policy of viewing [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI) output critically or skeptically.
- A strategy or system for ensuring that people help shape, evaluate, and refine a model's behavior. Keeping a human in the loop enables an AI to benefit from both machine intelligence and human intelligence. For example, a system in which an AI generates code which software engineers then review is a human-in-the-loop system.


## hyperparameter

#fundamentals

<br />

The variables that you or a hyperparameter tuning service

adjust during successive runs of training a model. For example,
[**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate) is a hyperparameter. You could
set the learning rate to 0.01 before one training session. If you
determine that 0.01 is too high, you could perhaps set the learning
rate to 0.003 for the next training session.

In contrast, [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) are the various
[**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) and [**bias**](https://developers.google.com/machine-learning/glossary.md.txt#bias) that the model
*learns* during training.

See [Linear regression:
Hyperparameters](https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters)
in Machine Learning Crash Course for more information.


## hyperplane

<br />

A boundary that separates a space into two subspaces. For example, a line is a
hyperplane in two dimensions and a plane is a hyperplane in three dimensions.
More typically in machine learning, a hyperplane is the boundary separating a
high-dimensional space. [**Kernel Support Vector Machines**](https://developers.google.com/machine-learning/glossary.md.txt#KSVMs) use
hyperplanes to separate positive classes from negative classes, often in a very
high-dimensional space.


## I

<br />


## i.i.d.

<br />

Abbreviation for [**independently and identically distributed**](https://developers.google.com/machine-learning/glossary.md.txt#iid).


## image recognition

<br />

A process that classifies object(s), pattern(s), or concept(s) in an image.
Image recognition is also known as **image classification**.


## imbalanced dataset

<br />

Synonym for [**class-imbalanced dataset**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set).


## implicit bias

#responsible

<br />

Automatically making an association or assumption based on one's mind
models and memories. Implicit bias can affect the following:

- How data is collected and classified.
- How machine learning systems are designed and developed.

For example, when building a [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model)
to identify wedding photos, an engineer may use the presence of a white dress
in a photo as a feature. However, white dresses have been customary only during
certain eras and in certain cultures.

See also [**confirmation bias**](https://developers.google.com/machine-learning/glossary.md.txt#confirmation_bias).


## imputation

<br />

Short form of [**value imputation**](https://developers.google.com/machine-learning/glossary.md.txt#value-imputation).


## incompatibility of fairness metrics

#responsible #Metric

<br />

The idea that some notions of fairness are mutually incompatible and
cannot be satisfied simultaneously. As a result, there is no single
universal [**metric**](https://developers.google.com/machine-learning/glossary.md.txt#fairness_metric) for quantifying fairness
that can be applied to all ML problems.

While this may seem discouraging, incompatibility of fairness metrics
doesn't imply that fairness efforts are fruitless. Instead, it suggests
that fairness must be defined contextually for a given ML problem, with
the goal of preventing harms specific to its use cases.

See ["On the
(im)possibility of fairness"](https://arxiv.org/pdf/1609.07236.pdf) for a more detailed discussion of the
incompatibility of fairness metrics.


## in-context learning

#generativeAI

<br />

Synonym for [**few-shot prompting**](https://developers.google.com/machine-learning/glossary.md.txt#few-shot-prompting).


## independently and identically distributed (i.i.d)

#fundamentals

<br />

Data drawn from a distribution that doesn't change, and where each value
drawn doesn't depend on values that have been drawn previously. An i.i.d.
is the [ideal gas](https://wikipedia.org/wiki/Ideal_gas)
of machine
learning---a useful mathematical construct but almost never exactly found
in the real world. For example, the distribution of visitors to a web page
may be i.i.d. over a brief window of time; that is, the distribution doesn't
change during that brief window and one person's visit is generally
independent of another's visit. However, if you expand that window of time,
seasonal differences in the web page's visitors may appear.

See also [**nonstationarity**](https://developers.google.com/machine-learning/glossary.md.txt#nonstationarity).


## individual fairness

#responsible #Metric

<br />

A fairness metric that checks whether similar individuals are classified
similarly. For example, Brobdingnagian Academy might want to satisfy
individual fairness by ensuring that two students with identical grades
and standardized test scores are equally likely to gain admission.

Note that individual fairness relies entirely on how you define "similarity"
(in this case, grades and test scores), and you can run the risk of
introducing new fairness problems if your similarity metric misses important
information (such as the rigor of a student's curriculum).

See ["Fairness Through
Awareness"](https://arxiv.org/pdf/1104.3913.pdf) for a more detailed discussion of individual fairness.


## inference

#fundamentals #generativeAI

<br />

In traditional machine learning, the process of making predictions by
applying a trained model to [**unlabeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example).
See [Supervised Learning](https://developers.google.com/machine-learning/intro-to-ml/supervised.md.txt)
in the Intro to ML course to learn more.

In [**large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model), inference is the
process of using a trained model to generate a [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response)
to an input [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt).

Inference has a somewhat different meaning in statistics. See the
[Wikipedia article on statistical inference](https://wikipedia.org/wiki/Statistical_inference) for details.


## inference path

#df

<br />

In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), during [**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference),
the route a particular [**example**](https://developers.google.com/machine-learning/glossary.md.txt#example) takes from the
[**root**](https://developers.google.com/machine-learning/glossary.md.txt#root) to other [**conditions**](https://developers.google.com/machine-learning/glossary.md.txt#condition), terminating with
a [**leaf**](https://developers.google.com/machine-learning/glossary.md.txt#leaf). For example, in the following decision tree, the
thicker arrows show the inference path for an example with the following
feature values:

- x = 7
- y = 12
- z = -3

The inference path in the following illustration travels through three
conditions before reaching the leaf (`Zeta`).


![A decision tree consisting of four conditions and five leaves.
The root condition is (x > 0). Since the answer is Yes, the
inference path travels from the root to the next condition (y > 0).
Since the answer is Yes, the inference path then travels to the
next condition (z > 0). Since the answer is No, the inference path
travels to its terminal node, which is the leaf (Zeta).](https://developers.google.com/static/machine-learning/glossary/images/information-gain.png)

**The three thick arrows show the inference path.**

See [Decision trees](https://developers.google.com/machine-learning/decision-forests/decision-trees.md.txt)
in the Decision Forests course for more information.


## information gain

#df #Metric

<br />

In [**decision forests**](https://developers.google.com/machine-learning/glossary.md.txt#decision-forest), the difference between
a node's [**entropy**](https://developers.google.com/machine-learning/glossary.md.txt#entropy) and the weighted (by number of examples)
sum of the entropy of its children nodes. A node's entropy is the entropy
of the examples in that node.

For example, consider the following entropy values:

- entropy of parent node = 0.6
- entropy of one child node with 16 relevant examples = 0.2
- entropy of another child node with 24 relevant examples = 0.1

So 40% of the examples are in one child node and 60% are in the
other child node. Therefore:

- weighted entropy sum of child nodes = (0.4 \* 0.2) + (0.6 \* 0.1) = 0.14

So, the information gain is:

- information gain = entropy of parent node - weighted entropy sum of child nodes
- information gain = 0.6 - 0.14 = 0.46

Most [**splitters**](https://developers.google.com/machine-learning/glossary.md.txt#splitter) seek to create [**conditions**](https://developers.google.com/machine-learning/glossary.md.txt#condition)
that maximize information gain.


## in-group bias

#responsible

<br />

Showing partiality to one's own group or own characteristics.
If testers or raters consist of the machine learning developer's friends,
family, or colleagues, then in-group bias may invalidate product testing
or the dataset.

In-group bias is a form of
[**group attribution bias**](https://developers.google.com/machine-learning/glossary.md.txt#group_attribution_bias).
See also [**out-group homogeneity bias**](https://developers.google.com/machine-learning/glossary.md.txt#out-group_homogeneity_bias).

See [Fairness: Types of
bias](https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias) in
Machine Learning Crash Course for more information.


## input generator

<br />

A mechanism by which data is loaded into
a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural-network).

An input generator can be thought of as a component responsible for processing
raw data into tensors which are iterated over to generate batches for
training, evaluation, and inference.


## input layer

#fundamentals

<br />

The [**layer**](https://developers.google.com/machine-learning/glossary.md.txt#layer) of a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) that
holds the [**feature vector**](https://developers.google.com/machine-learning/glossary.md.txt#feature_vector). That is, the input layer
provides [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) for [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) or
[**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference). For example, the input layer in the following
neural network consists of two features:


![Four layers: an input layer, two hidden layers, and an output layer.](https://developers.google.com/static/machine-learning/glossary/images/InputLayer.png)


## in-set condition

#df

<br />

In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), a [**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition)
that tests for the presence of one item in a set of items.
For example, the following is an in-set condition:

      house-style in [tudor, colonial, cape]

During inference, if the value of the house-style [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature)
is `tudor` or `colonial` or `cape`, then this condition evaluates to Yes. If
the value of the house-style feature is something else (for example, `ranch`),
then this condition evaluates to No.

In-set conditions usually lead to more efficient decision trees than
conditions that test [**one-hot encoded**](https://developers.google.com/machine-learning/glossary.md.txt#one-hot_encoding) features.


## instance

<br />

Synonym for [**example**](https://developers.google.com/machine-learning/glossary.md.txt#example).


## instruction tuning

#generativeAI

<br />

A form of [**fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning) that improves a
[**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI) model's ability to follow
instructions. Instruction tuning involves training a model on a series
of instruction prompts, typically covering a wide
variety of tasks. The resulting instruction-tuned model then tends to
generate useful [**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response) to
[**zero-shot prompts**](https://developers.google.com/machine-learning/glossary.md.txt#zero-shot-prompting) across a variety of tasks.

Compare and contrast with:

- [**parameter-efficient tuning**](https://developers.google.com/machine-learning/glossary.md.txt#parameter-efficient-tuning)
- [**prompt tuning**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-tuning)


## interpretability

#fundamentals

<br />

The ability to explain or to present an ML [**model's**](https://developers.google.com/machine-learning/glossary.md.txt#model) reasoning in
understandable terms to a human.

Most [**linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression) models, for example, are highly
interpretable. (You merely need to look at the trained weights for each
feature.) Decision forests are also highly interpretable. Some models, however,
require sophisticated visualization to become interpretable.

You can use the
[**Learning Interpretability Tool (LIT)**](https://developers.google.com/machine-learning/glossary.md.txt#Learning-Interpretability-Tool)
to interpret ML models.


## inter-rater agreement

#Metric

<br />

A measurement of how often human raters agree when doing a task.
If raters disagree, the task instructions may need to be improved.
Also sometimes called **inter-annotator agreement** or
**inter-rater reliability** . See also
[Cohen's
kappa](https://wikipedia.org/wiki/Cohen%27s_kappa),
which is one of the most popular inter-rater agreement measurements.

See [Categorical data: Common
issues](https://developers.google.com/machine-learning/crash-course/categorical-data/issues)
in Machine Learning Crash Course for more information.


## intersection over union (IoU)

<br />

The intersection of two sets divided by their union. In machine-learning
image-detection tasks, IoU is used to measure the accuracy of the model's
predicted [**bounding box**](https://developers.google.com/machine-learning/glossary.md.txt#bounding_box) with respect to the
[**ground-truth**](https://developers.google.com/machine-learning/glossary.md.txt#ground_truth) bounding box. In this case, the IoU for the
two boxes is the ratio between the overlapping area and the total area, and
its value ranges from 0 (no overlap of predicted bounding box and ground-truth
bounding box) to 1 (predicted bounding box and ground-truth bounding box have
the exact same coordinates).

For example, in the image below:

- The predicted bounding box (the coordinates delimiting where the model predicts the night table in the painting is located) is outlined in purple.
- The ground-truth bounding box (the coordinates delimiting where the night table in the painting is actually located) is outlined in green.


![The Van Gogh painting Vincent's Bedroom in Arles, with two different
bounding boxes around the night table beside the bed. The ground-truth
bounding box (in green) perfectly circumscribes the night table. The
predicted bounding box (in purple) is offset 50% down and to the right
of the ground-truth bounding box; it encloses the bottom-right quarter
of the night table, but misses the rest of the table.](https://developers.google.com/static/machine-learning/glossary/images/iou_van_gogh_bounding_boxes.jpg)

Here, the intersection of the bounding boxes for prediction and ground truth
(below left) is 1, and the union of the bounding boxes for prediction and
ground truth (below right) is 7, so the IoU is \\(\\frac{1}{7}\\).
![Same image as above, but with each bounding box divided into four
quadrants. There are seven quadrants total, as the bottom-right
quadrant of the ground-truth bounding box and the top-left
quadrant of the predicted bounding box overlap each other. This
overlapping section (highlighted in green) represents the
intersection, and has an area of 1.](https://developers.google.com/static/machine-learning/glossary/images/iou_van_gogh_intersection.jpg) ![Same image as above, but with each bounding box divided into four
quadrants. There are seven quadrants total, as the bottom-right
quadrant of the ground-truth bounding box and the top-left
quadrant of the predicted bounding box overlap each other.
The entire interior enclosed by both bounding boxes
(highlighted in green) represents the union, and has
an area of 7.](https://developers.google.com/static/machine-learning/glossary/images/iou_van_gogh_union.jpg)


## IoU

<br />

Abbreviation for [**intersection over union**](https://developers.google.com/machine-learning/glossary.md.txt#intersection_over_union).


## item matrix

<br />

In [**recommendation systems**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system), a
matrix of [**embedding vectors**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_vector) generated by
[**matrix factorization**](https://developers.google.com/machine-learning/glossary.md.txt#matrix_factorization)
that holds latent signals about each [**item**](https://developers.google.com/machine-learning/glossary.md.txt#items).
Each row of the item matrix holds the value of a single latent
feature for all items.
For example, consider a movie recommendation system. Each column
in the item matrix represents a single movie. The latent signals
might represent genres, or might be harder-to-interpret
signals that involve complex interactions among genre, stars,
movie age, or other factors.

The item matrix has the same number of columns as the target
matrix that is being factorized. For example, given a movie
recommendation system that evaluates 10,000 movie titles, the
item matrix will have 10,000 columns.


## items

<br />

In a [**recommendation system**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system), the entities that
a system recommends. For example, videos are the items that a video store
recommends, while books are the items that a bookstore recommends.


## iteration

#fundamentals

<br />

A single update of a [**model's**](https://developers.google.com/machine-learning/glossary.md.txt#model) parameters---the model's
[**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) and [**biases**](https://developers.google.com/machine-learning/glossary.md.txt#bias)---during
[**training**](https://developers.google.com/machine-learning/glossary.md.txt#training). The [**batch size**](https://developers.google.com/machine-learning/glossary.md.txt#batch_size) determines
how many examples the model processes in a single iteration. For instance,
if the batch size is 20, then the model processes 20 examples before
adjusting the parameters.

When training a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network), a single iteration
involves the following two passes:

1. A forward pass to evaluate loss on a single batch.
2. A backward pass ([**backpropagation**](https://developers.google.com/machine-learning/glossary.md.txt#backpropagation)) to adjust the model's parameters based on the loss and the learning rate.

See [Gradient
descent](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent)
in Machine Learning Crash Course for more information.


## J

<br />


## JAX

<br />

An array computing library, bringing together
[**XLA (Accelerated Linear Algebra)**](https://developers.google.com/machine-learning/glossary.md.txt#XLA) and automatic differentiation
for high-performance numerical computing. JAX provides a simple and powerful
API for writing accelerated numerical code with composable transformations.
JAX provides features such as:

- `grad` (automatic differentiation)
- `jit` (just-in-time compilation)
- `vmap` (automatic vectorization or batching)
- `pmap` (parallelization)

JAX is a language for expressing and composing transformations of numerical
code, analogous---but much larger in scope---to Python's [**NumPy**](https://developers.google.com/machine-learning/glossary.md.txt#numpy)
library. (In fact, the .numpy library under JAX is a functionally equivalent,
but entirely rewritten version of the Python NumPy library.)

JAX is particularly well-suited for speeding up many machine learning tasks
by transforming the models and data into a form suitable for parallelism
across GPU and [**TPU**](https://developers.google.com/machine-learning/glossary.md.txt#TPU) [**accelerator chips**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip).

[**Flax**](https://developers.google.com/machine-learning/glossary.md.txt#flax), [**Optax**](https://developers.google.com/machine-learning/glossary.md.txt#Optax),
[**Pax**](https://developers.google.com/machine-learning/glossary.md.txt#pax), and many other
libraries are built on the JAX infrastructure.


## K

<br />


## Keras

<br />

A popular Python machine learning API.
[Keras](https://keras.io)
runs on
several deep learning frameworks, including TensorFlow, where it is made
available as
[tf.keras](https://www.tensorflow.org/api_docs/python/tf/keras).


## Kernel Support Vector Machines (KSVMs)

<br />

A classification algorithm that seeks to maximize the margin between
[**positive**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class) and
[**negative classes**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class) by mapping input data vectors
to a higher dimensional space. For example, consider a classification
problem in which the input dataset
has a hundred features. To maximize the margin between
positive and negative classes, a KSVM could internally map those features into
a million-dimension space. KSVMs uses a loss function called
[**hinge loss**](https://developers.google.com/machine-learning/glossary.md.txt#hinge-loss).


## keypoints

<br />

The coordinates of particular features in an image. For example, for an
[**image recognition**](https://developers.google.com/machine-learning/glossary.md.txt#image_recognition) model that distinguishes
flower species, keypoints might be the center of each petal, the stem,
the stamen, and so on.


## k-fold cross validation

<br />

An algorithm for predicting a model's ability to
[**generalize**](https://developers.google.com/machine-learning/glossary.md.txt#generalization) to new data. The *k* in k-fold refers to the
number of equal groups you divide a dataset's examples into; that is, you train
and test your model k times. For each round of training and testing, a
different group is the test set, and all remaining groups become the training
set. After k rounds of training and testing, you calculate the mean and
standard deviation of the chosen test metric(s).

For example, suppose your dataset consists of 120 examples. Further suppose,
you decide to set k to 4. Therefore, after shuffling the examples,
you divide the dataset into four equal groups of 30 examples and conduct four
training and testing rounds:


![A dataset broken into four equal groups of examples. In Round 1,
the first three groups are used for training and the last group
is used for testing. In Round 2, the first two groups and the last
group are used for training, while the third group is used for
testing. In Round 3, the first group and the last two groups are
used for training, while the second group is used for testing.
In Round 4, the first group is used is for testing, while the final
three groups are used for training.](https://developers.google.com/static/machine-learning/glossary/images/k-folds.png)

For example, [**Mean Squared Error (MSE)**](https://developers.google.com/machine-learning/glossary.md.txt#MSE) might
be the most meaningful metric for a linear regression model. Therefore, you
would find the mean and standard deviation of the MSE across all four rounds.


## k-means

#clustering

<br />

A popular [**clustering**](https://developers.google.com/machine-learning/glossary.md.txt#clustering) algorithm that groups examples
in unsupervised learning. The k-means algorithm basically does the following:

- Iteratively determines the best k center points (known as [**centroids**](https://developers.google.com/machine-learning/glossary.md.txt#centroid)).
- Assigns each example to the closest centroid. Those examples nearest the same centroid belong to the same group.

The k-means algorithm picks centroid locations to minimize the cumulative
*square* of the distances from each example to its closest centroid.

For example, consider the following plot of dog height to dog width:


![A Cartesian plot with several dozen data points.](https://developers.google.com/static/machine-learning/glossary/images/DogDimensions.svg)

If k=3, the k-means algorithm will determine three centroids. Each example
is assigned to its closest centroid, yielding three groups:


![The same Cartesian plot as in the previous illustration, except
with three centroids added.
The previous data points are clustered into three distinct groups,
with each group representing the data points closest to a particular
centroid.](https://developers.google.com/static/machine-learning/glossary/images/DogDimensionsKMeans.svg)

Imagine that a manufacturer wants to determine the ideal sizes for small,
medium, and large sweaters for dogs. The three centroids identify the mean
height and mean width of each dog in that cluster. So, the manufacturer
should probably base sweater sizes on those three centroids. Note that
the centroid of a cluster is typically *not* an example in the cluster.

The preceding illustrations shows k-means for examples with only
two features (height and width). Note that k-means can group examples
across many features.

See [What is k-means clustering?](https://developers.google.com/machine-learning/clustering/kmeans/overview.md.txt)
in the Clustering course for more information.


## k-median

#clustering

<br />

A clustering algorithm closely related to [**k-means**](https://developers.google.com/machine-learning/glossary.md.txt#k-means). The
practical difference between the two is as follows:

- In k-means, centroids are determined by minimizing the sum of the *squares* of the distance between a centroid candidate and each of its examples.
- In k-median, centroids are determined by minimizing the sum of the distance between a centroid candidate and each of its examples.

Note that the definitions of distance are also different:

- k-means relies on the [Euclidean distance](https://wikipedia.org/wiki/Euclidean_distance) from the centroid to an example. (In two dimensions, the Euclidean distance means using the Pythagorean theorem to calculate the hypotenuse.) For example, the k-means distance between (2,2) and (5,-2) would be:

$$ {\\text{Euclidean distance}} = {\\sqrt {(2-5)\^2 + (2--2)\^2}} = 5 $$

- k-median relies on the [Manhattan distance](https://wikipedia.org/wiki/Taxicab_geometry) from the centroid to an example. This distance is the sum of the absolute deltas in each dimension. For example, the k-median distance between (2,2) and (5,-2) would be:

$$ {\\text{Manhattan distance}} = \\lvert 2-5 \\rvert + \\lvert 2--2 \\rvert = 7 $$


## L

<br />


## L~0~ regularization

#fundamentals

<br />

A type of [**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization) that
penalizes the *total number* of nonzero [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight)
in a model. For example, a model having 11 nonzero weights
would be penalized more than a similar model having 10 nonzero weights.

L~0~ regularization is sometimes called *L0-norm regularization*.

#### Click the icon for additional notes.


L~0~ regularization is generally impractical in large models because
L~0~ regularization turns training into a
[**convex**](https://developers.google.com/machine-learning/glossary.md.txt#convex_function)
optimization problem.

*** ** * ** ***


## L~1~ loss

#fundamentals #Metric

<br />

A [**loss function**](https://developers.google.com/machine-learning/glossary.md.txt#loss-function) that calculates the absolute value
of the difference between actual [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label) values and
the values that a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) predicts. For example, here's the
calculation of L~1~ loss for a [**batch**](https://developers.google.com/machine-learning/glossary.md.txt#batch) of five
[**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example):

| Actual value of example | Model's predicted value | Absolute value of delta |
|---|---|---|
| 7 | 6 | 1 |
| 5 | 4 | 1 |
| 8 | 11 | 3 |
| 4 | 6 | 2 |
| 9 | 8 | 1 |

L~1~ loss is less sensitive to [**outliers**](https://developers.google.com/machine-learning/glossary.md.txt#outliers)
than [**L~2~ loss**](https://developers.google.com/machine-learning/glossary.md.txt#squared_loss).

The [**Mean Absolute Error**](https://developers.google.com/machine-learning/glossary.md.txt#MAE) is the average
L~1~ loss per example.

#### Click the icon to see the formal math.


$$ L_1 loss = \\sum_{i=0}\^n \| y_i - \\hat{y}_i \|$$
where:

- $n$ is the number of examples.
- $y$ is the actual value of the label.
- $\\hat{y}$ is the value that the model predicts for $y$.

*** ** * ** ***

See
[Linear regression: Loss](https://developers.google.com/machine-learning/crash-course/linear-regression/loss.md.txt)
in Machine Learning Crash Course for more information.


## L~1~ regularization

#fundamentals

<br />

A type of [**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization) that penalizes
[**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) in proportion to the sum of the absolute value of
the weights. L~1~ regularization helps drive the weights of irrelevant
or barely relevant features to *exactly 0* . A [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) with
a weight of 0 is effectively removed from the model.

Contrast with [**L~2~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L2_regularization).


## L~2~ loss

#fundamentals #Metric

<br />

A [**loss function**](https://developers.google.com/machine-learning/glossary.md.txt#loss-function) that calculates the square
of the difference between actual [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label) values and
the values that a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) predicts. For example, here's the
calculation of L~2~ loss for a [**batch**](https://developers.google.com/machine-learning/glossary.md.txt#batch) of five
[**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example):

| Actual value of example | Model's predicted value | Square of delta |
|---|---|---|
| 7 | 6 | 1 |
| 5 | 4 | 1 |
| 8 | 11 | 9 |
| 4 | 6 | 4 |
| 9 | 8 | 1 |

Due to squaring, L~2~ loss amplifies the influence of
[**outliers**](https://developers.google.com/machine-learning/glossary.md.txt#outliers).
That is, L~2~ loss reacts more strongly to bad predictions than
[**L~1~ loss**](https://developers.google.com/machine-learning/glossary.md.txt#L1_loss). For example, the L~1~ loss
for the preceding batch would be 8 rather than 16. Notice that a single
outlier accounts for 9 of the 16.

[**Regression models**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model) typically use L~2~ loss
as the loss function.

The [**Mean Squared Error**](https://developers.google.com/machine-learning/glossary.md.txt#MSE) is the average
L~2~ loss per example.
**Squared loss** is another name for L~2~ loss.

#### Click the icon to see the formal math.


$$ L_2 loss = \\sum_{i=0}\^n {(y_i - \\hat{y}_i)}\^2$$
where:

- $n$ is the number of examples.
- $y$ is the actual value of the label.
- $\\hat{y}$ is the value that the model predicts for $y$.

*** ** * ** ***

See [Logistic regression: Loss and
regularization](https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization)
in Machine Learning Crash Course for more information.


## L~2~ regularization

#fundamentals

<br />

A type of [**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization) that penalizes
[**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) in proportion to the sum of the *squares* of the weights.
L~2~ regularization helps drive [**outlier**](https://developers.google.com/machine-learning/glossary.md.txt#outliers) weights (those
with high positive or low negative values) closer to 0 but *not quite to 0*.
Features with values very close to 0 remain in the model
but don't influence the model's prediction very much.

L~2~ regularization always improves generalization in
[**linear models**](https://developers.google.com/machine-learning/glossary.md.txt#linear_model).

Contrast with [**L~1~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L1_regularization).

See [Overfitting: L2
regularization](https://developers.google.com/machine-learning/crash-course/overfitting/regularization)
in Machine Learning Crash Course for more information.


## label

#fundamentals

<br />

In [**supervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning), the
"answer" or "result" portion of an [**example**](https://developers.google.com/machine-learning/glossary.md.txt#example).

Each [**labeled example**](https://developers.google.com/machine-learning/glossary.md.txt#labeled_example) consists of one or more
[**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) and a label. For example, in a spam
detection dataset, the label would probably be either "spam" or
"not spam." In a rainfall dataset, the label might be the amount of
rain that fell during a certain period.

See [Supervised Learning](https://developers.google.com/machine-learning/intro-to-ml/supervised.md.txt)
in Introduction to Machine Learning for more information.


## labeled example

#fundamentals

<br />

An example that contains one or more [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) and a
[**label**](https://developers.google.com/machine-learning/glossary.md.txt#label). For example, the following table shows three
labeled examples from a house valuation model, each with three features
and one label:

| Number of bedrooms | Number of bathrooms | House age | House price (label) |
|---|---|---|---|
| 3 | 2 | 15 | $345,000 |
| 2 | 1 | 72 | $179,000 |
| 4 | 2 | 34 | $392,000 |

In [**supervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning),
models train on labeled examples and make predictions on
[**unlabeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example).

Contrast labeled example with unlabeled examples.

See [Supervised Learning](https://developers.google.com/machine-learning/intro-to-ml/supervised.md.txt)
in Introduction to Machine Learning for more information.


## label leakage

<br />

A model design flaw in which a [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) is a proxy for the
[**label**](https://developers.google.com/machine-learning/glossary.md.txt#label). For example, consider a
[**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification) model that predicts
whether or not a prospective customer will purchase a particular product.
Suppose that one of the features for the model is a Boolean named
`SpokeToCustomerAgent`. Further suppose that a customer agent is only
assigned *after* the prospective customer has actually purchased the
product. During training, the model will quickly learn the association
between `SpokeToCustomerAgent` and the label.

See [Monitoring
pipelines](https://developers.google.com/machine-learning/crash-course/production-ml-systems/monitoring)
in Machine Learning Crash Course for more information.


## lambda

#fundamentals

<br />

Synonym for [**regularization rate**](https://developers.google.com/machine-learning/glossary.md.txt#regularization_rate).

Lambda is an overloaded term. Here we're focusing on the term's
definition within [**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization).


## LaMDA (Language Model for Dialogue Applications)

<br />

A [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer)-based
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) developed by Google trained on
a large dialogue dataset that can generate realistic conversational
[**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response).

[LaMDA: our breakthrough conversation
technology](https://blog.google/technology/ai/lamda/) provides an overview.


## landmarks

<br />

Synonym for [**keypoints**](https://developers.google.com/machine-learning/glossary.md.txt#keypoints).


## language model

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) that estimates the probability of a [**token**](https://developers.google.com/machine-learning/glossary.md.txt#token)
or sequence of tokens occurring in a longer sequence of tokens.

#### Click the icon for additional notes.


Though counterintuitive, many models that evaluate text are not
**language models** . For example, text classification models and sentiment
analysis models are not **language models**.

*** ** * ** ***

See [What is a language model?](https://developers.google.com/machine-learning/crash-course/llm.md.txt)
in Machine Learning Crash Course for more information.


## large language model

#generativeAI

<br />

At a minimum, a [**language model**](https://developers.google.com/machine-learning/glossary.md.txt#language-model) having a very high number
of [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter). More informally, any
[**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer)-based language model, such as
[**Gemini**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini) or [**GPT**](https://developers.google.com/machine-learning/glossary.md.txt#GPT).

See [Large language models (LLMs)](https://developers.google.com/machine-learning/crash-course/llm.md.txt)
in Machine Learning Crash Course for more information.


## latency

#generativeAI

<br />

The time it takes for a model to process input and generate a response.
A *high* latency response takes takes longer to generate than a
*low* latency response.

Factors that influence latency of
[**large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) include:

- Input and output [**token**](https://developers.google.com/machine-learning/glossary.md.txt#token) lengths
- Model complexity
- The infrastructure the model runs on

Optimizing for latency is crucial for creating responsive and user-friendly
applications.


## latent space

<br />

Synonym for [**embedding space**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_space).


## layer

#fundamentals

<br />

A set of [**neurons**](https://developers.google.com/machine-learning/glossary.md.txt#neuron) in a
[**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network). Three common types of layers
are as follows:

- The [**input layer**](https://developers.google.com/machine-learning/glossary.md.txt#input-layer), which provides values for all the [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature).
- One or more [**hidden layers**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer), which find nonlinear relationships between the features and the label.
- The [**output layer**](https://developers.google.com/machine-learning/glossary.md.txt#output_layer), which provides the prediction.

For example, the following illustration shows a neural network with
one input layer, two hidden layers, and one output layer:


![A neural network with one input layer, two hidden layers, and one
output layer. The input layer consists of two features. The first
hidden layer consists of three neurons and the second hidden layer
consists of two neurons. The output layer consists of a single node.](https://developers.google.com/static/machine-learning/glossary/images/Layers.png)

In [**TensorFlow**](https://developers.google.com/machine-learning/glossary.md.txt#TensorFlow), **layers** are also Python functions that take
[**Tensors**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) and configuration options as input and
produce other tensors as output.


## Layers API (tf.layers)

#TensorFlow

<br />

A TensorFlow API for constructing a [**deep**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model) neural network
as a composition of layers. The Layers API lets you build different
types of [**layers**](https://developers.google.com/machine-learning/glossary.md.txt#layer), such as:

- `tf.layers.Dense` for a [**fully-connected layer**](https://developers.google.com/machine-learning/glossary.md.txt#fully_connected_layer).
- `tf.layers.Conv2D` for a convolutional layer.

The Layers API follows the [**Keras**](https://developers.google.com/machine-learning/glossary.md.txt#Keras) layers API conventions.
That is, aside from a different prefix, all functions in the Layers API
have the same names and signatures as their counterparts in the Keras
layers API.


## leaf

#df

<br />

Any endpoint in a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree). Unlike a
[**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition), a leaf doesn't perform a test.
Rather, a leaf is a possible prediction. A leaf is also the terminal
[**node**](https://developers.google.com/machine-learning/glossary.md.txt#node) of an [**inference path**](https://developers.google.com/machine-learning/glossary.md.txt#inference-path).

For example, the following decision tree contains three leaves:


![A decision tree with two conditions leading to three leaves.](https://developers.google.com/static/machine-learning/glossary/images/Leaf.png)

See [Decision trees](https://developers.google.com/machine-learning/decision-forests/decision-trees.md.txt)
in the Decision Forests course for more information.


## Learning Interpretability Tool (LIT)

<br />

A visual, interactive model-understanding and data visualization tool.

You can use open-source [LIT](https://pair-code.github.io/lit/) to
[**interpret**](https://developers.google.com/machine-learning/glossary.md.txt#interpretability) models or to visualize text, image, and
tabular data.


## learning rate

#fundamentals

<br />

A floating-point number that tells the [**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent)
algorithm how strongly to adjust weights and biases on each
[**iteration**](https://developers.google.com/machine-learning/glossary.md.txt#iteration). For example, a learning rate of 0.3 would
adjust weights and biases three times more powerfully than a learning rate
of 0.1.

Learning rate is a key [**hyperparameter**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter). If you set
the learning rate too low, training will take too long. If
you set the learning rate too high, gradient descent often has trouble
reaching [**convergence**](https://developers.google.com/machine-learning/glossary.md.txt#convergence).

#### Click the icon for a more mathematical explanation.


During each iteration, the
[**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent)
algorithm multiplies the
learning rate by the gradient. The resulting product is called the
**gradient step**.

*** ** * ** ***

See [Linear regression:
Hyperparameters](https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters)
in Machine Learning Crash Course for more information.


## least squares regression

<br />

A [**linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression) model trained by minimizing
[**L~2~ Loss**](https://developers.google.com/machine-learning/glossary.md.txt#L2_loss).


## least-to-most prompting

<br />

A form of [**prompt chaining**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-chaining) that divides complex
problems into an ordered set of simpler problems. For example, here's
a least-to-most prompting strategy for a certain problem:

1. Divide a complex problem into an ordered list of simpler sub-problems. For this example, assume it is three sub-problems.
2. Prompt 1: Ask the LLM to solve the first sub-problem. The LLM returns Response 1.
3. Prompt 2: Integrate all or part of Response 1 into the prompt to solve the second sub-problem. The LLM returns Response 2.
4. Prompt 3: Integrate all or part of Response 2 into the prompt to solve the third sub-problem. The LLM's response to Prompt 3 is the "final" answer to the initial complex problem.

Note that each step depends on the solution to the preceding step.

Contrast with [**tree-of-thought prompting**](https://developers.google.com/machine-learning/glossary.md.txt#tree-of-thought-prompting).


## Levenshtein Distance

#metric

<br />

An [**edit distance**](https://developers.google.com/machine-learning/glossary.md.txt#edit-distance) metric that calculates the fewest delete,
insert, and substitute operations required to change one word to another.
For example, the Levenshtein distance between the words "heart" and "darts"
is three because the following three edits are the fewest changes to turn
one word into the other:

1. heart → deart (substitute "h" with "d")
2. deart → dart (delete "e")
3. dart → darts (insert "s")

Note that the preceding sequence isn't the only path of three edits.


## linear

#fundamentals

<br />

A relationship between two or more variables that can be represented solely
through addition and multiplication.

The plot of a linear relationship is a line.

Contrast with [**nonlinear**](https://developers.google.com/machine-learning/glossary.md.txt#nonlinear).


## linear model

#fundamentals

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) that assigns one [**weight**](https://developers.google.com/machine-learning/glossary.md.txt#weight) per
[**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) to make [**predictions**](https://developers.google.com/machine-learning/glossary.md.txt#prediction).
(Linear models also incorporate a [**bias**](https://developers.google.com/machine-learning/glossary.md.txt#bias).) In contrast,
the relationship of features to predictions in [**deep models**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model)
is generally **nonlinear**.

Linear models are usually easier to train and more
[**interpretable**](https://developers.google.com/machine-learning/glossary.md.txt#interpretability) than deep models. However,
deep models can learn complex relationships *between* features.

[**Linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression) and
[**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression) are two types of linear models.

#### Click the icon to see the math.

A linear model follows this formula:
$$y' = b + w_1x_1 + w_2x_2 + ... w_nx_n$$ where:

- y' is the raw prediction. (In certain kinds of linear models, this raw prediction will be further modified. For example, see [**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression).)
- b is the [**bias**](https://developers.google.com/machine-learning/glossary.md.txt#bias).
- w is a [**weight**](https://developers.google.com/machine-learning/glossary.md.txt#weight), so w~1~ is the weight of the first feature, w~2~ is the weight of the second feature, and so on.
- x is a [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature), so x~1~ is the value of the first feature, x~2~ is the value of the second feature, and so on.

For example, suppose a linear model for three features learns the following bias and weights:

<!-- -->

- b = 7
- w~1~ = -2.5
- w~2~ = -1.2
- w~3~ = 1.4

Therefore, given three features (x~1~, x~2~, and x~3~), the linear model uses the following equation to generate each prediction:

```
y' = 7 + (-2.5)(x1) + (-1.2)(x2) + (1.4)(x3)
```

Suppose a particular example contains the following values:

- x~1~ = 4
- x~2~ = -10
- x~3~ = 5

Plugging those values into the formula yields a prediction for this example:

```
y' = 7 + (-2.5)(4) + (-1.2)(-10) + (1.4)(5)
y' = 16
```

Linear models include not only models that use only a linear equation to
make predictions but also a broader set of models that use a linear equation
as just one component of the formula that makes predictions.
For example, logistic regression post-processes the raw
prediction (y') to produce a final prediction value between 0 and 1,
exclusively.

*** ** * ** ***


## linear regression

#fundamentals

<br />

A type of machine learning model in which both of the following are true:

- The model is a [**linear model**](https://developers.google.com/machine-learning/glossary.md.txt#linear_model).
- The prediction is a floating-point value. (This is the [**regression**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model) part of *linear regression*.)

Contrast linear regression with [**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression).
Also, contrast regression with [**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model).

See [Linear regression](https://developers.google.com/machine-learning/crash-course/linear-regression.md.txt)
in Machine Learning Crash Course for more information.


## LIT

<br />

Abbreviation for the
[**Learning Interpretability Tool (LIT)**](https://developers.google.com/machine-learning/glossary.md.txt#Learning-Interpretability-Tool),
which was previously known as the Language Interpretability Tool.


## LLM

#generativeAI

<br />

Abbreviation for [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model).


## LLM evaluations (evals)

#generativeAI #Metric

<br />

A set of metrics and benchmarks for assessing the performance of
[**large language models**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) (LLMs). At a high level,
LLM evaluations:

- Help researchers identify areas where LLMs need improvement.
- Are useful in comparing different LLMs and identifying the best LLM for a particular task.
- Help ensure that LLMs are safe and ethical to use.

See [Large language
models (LLMs)](https://developers.google.com/machine-learning/crash-course/linear-regression)
in Machine Learning Crash Course for more information.


## logistic regression

#fundamentals

<br />

A type of [**regression model**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model) that predicts a probability.
Logistic regression models have the following characteristics:

- The label is [**categorical**](https://developers.google.com/machine-learning/glossary.md.txt#categorical_data). The term logistic regression usually refers to **binary logistic regression** , that is, to a model that calculates probabilities for labels with two possible values. A less common variant, **multinomial logistic regression**, calculates probabilities for labels with more than two possible values.
- The loss function during training is [**Log Loss**](https://developers.google.com/machine-learning/glossary.md.txt#Log_Loss). (Multiple Log Loss units can be placed in parallel for labels with more than two possible values.)
- The model has a linear architecture, not a deep neural network. However, the remainder of this definition also applies to [**deep models**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model) that predict probabilities for categorical labels.

For example, consider a logistic regression model that calculates the
probability of an input email being either spam or not spam.
During inference, suppose the model predicts 0.72. Therefore, the
model is estimating:

- A 72% chance of the email being spam.
- A 28% chance of the email not being spam.

A logistic regression model uses the following two-step architecture:

1. The model generates a raw prediction (y') by applying a linear function of input features.
2. The model uses that raw prediction as input to a [**sigmoid function**](https://developers.google.com/machine-learning/glossary.md.txt#sigmoid-function), which converts the raw prediction to a value between 0 and 1, exclusive.

Like any regression model, a logistic regression model predicts a number.
However, this number typically becomes part of a binary classification
model as follows:

- If the predicted number is *greater* than the [**classification threshold**](https://developers.google.com/machine-learning/glossary.md.txt#classification_threshold), the binary classification model predicts the positive class.
- If the predicted number is *less* than the classification threshold, the binary classification model predicts the negative class.

See [Logistic regression](https://developers.google.com/machine-learning/crash-course/logistic-regression.md.txt)
in Machine Learning Crash Course for more information.


## logits

<br />

The vector of raw (non-normalized) predictions that a classification
model generates, which is ordinarily then passed to a normalization function.
If the model is solving a [**multi-class classification**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class)
problem, logits typically become an input to the
[**softmax**](https://developers.google.com/machine-learning/glossary.md.txt#softmax) function.
The softmax function then generates a vector of (normalized)
probabilities with one value for each possible class.


## Log Loss

#fundamentals

<br />

The [**loss function**](https://developers.google.com/machine-learning/glossary.md.txt#loss-function) used in binary
[**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression).

#### Click the icon to see the math.


The following formula calculates Log Loss:
$$\\text{Log Loss} = \\sum_{(x,y)\\in D} -y\\log(y') - (1 - y)\\log(1 - y')$$ where:

- \\((x,y)\\in D\\) is the dataset containing many labeled examples, which are \\((x,y)\\) pairs.
- \\(y\\) is the label in a labeled example. Since this is logistic regression, every value of \\(y\\) must either be 0 or 1.
- \\(y'\\) is the predicted value (somewhere between 0 and 1, exclusive), given the set of features in \\(x\\).

*** ** * ** ***

See [Logistic regression: Loss and regularization](https://developers.google.com/machine-learning/crash-course/logistic-regression/loss-regularization.md.txt)
in Machine Learning Crash Course for more information.


## log-odds

#fundamentals

<br />

The logarithm of the odds of some event.

#### Click the icon to see the math.


If the event is a binary probability, then **odds** refers to
the ratio of the probability of success (*p*) to the probability of
failure (1-*p*). For example, suppose that a given event has a 90%
probability of success and a 10% probability of failure. In this case,
odds is calculated as follows:
$$ {\\text{odds}} = \\frac{\\text{p}} {\\text{(1-p)}} = \\frac{.9} {.1} = {\\text{9}} $$

The log-odds is simply the logarithm of the odds. By convention,
"logarithm" refers to
[natural logarithm](https://wikipedia.org/wiki/Natural_logarithm),
but logarithm could actually be any base greater than 1.
Sticking to convention, the log-odds of our example is therefore:
$$ {\\text{log-odds}} = ln(9) \~= 2.2 $$

The log-odds function is the inverse of the
[**sigmoid function**](https://developers.google.com/machine-learning/glossary.md.txt#sigmoid-function).

*** ** * ** ***


## Long Short-Term Memory (LSTM)

<br />

A type of cell in a
[**recurrent neural network**](https://developers.google.com/machine-learning/glossary.md.txt#recurrent_neural_network) used to process
sequences of data in applications such as handwriting recognition,
[**machine translation**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation), and image captioning. LSTMs
address the [**vanishing gradient problem**](https://developers.google.com/machine-learning/glossary.md.txt#vanishing_gradient_problem) that
occurs when training RNNs due to long data sequences by maintaining history in
an internal memory state based on new input and context from previous cells in
the RNN.


## LoRA

#generativeAI

<br />

Abbreviation for [**Low-Rank Adaptability**](https://developers.google.com/machine-learning/glossary.md.txt#Low-Rank-Adaptability).


## loss

#fundamentals #Metric

<br />

During the [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) of a
[**supervised model**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning), a measure of how far a
model's [**prediction**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) is from its [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label).

A [**loss function**](https://developers.google.com/machine-learning/glossary.md.txt#loss-function) calculates the loss.

See [Linear regression: Loss](https://developers.google.com/machine-learning/crash-course/linear-regression/loss.md.txt)
in Machine Learning Crash Course for more information.


## loss aggregator

<br />

A type of [**machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#machine_learning) algorithm that
improves the [**performance**](https://developers.google.com/machine-learning/glossary.md.txt#performance) of a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model)
by combining the [**predictions**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) of multiple models and
using those predictions to make a single prediction. As a result,
a loss aggregator can reduce the variance of the predictions and
improve the [**accuracy**](https://developers.google.com/machine-learning/glossary.md.txt#accuracy) of the predictions.


## loss curve

#fundamentals

<br />

A plot of [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss) as a function of the number of training
[**iterations**](https://developers.google.com/machine-learning/glossary.md.txt#iteration). The following plot shows a typical loss
curve:


![A Cartesian graph of loss versus training iterations, showing a
rapid drop in loss for the initial iterations, followed by a gradual
drop, and then a flat slope during the final iterations.](https://developers.google.com/static/machine-learning/glossary/images/LossCurveSmooth.png)

Loss curves can help you determine when your model is
[**converging**](https://developers.google.com/machine-learning/glossary.md.txt#convergence) or [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting).

Loss curves can plot all of the following types of loss:

- [**training loss**](https://developers.google.com/machine-learning/glossary.md.txt#training-loss)
- [**validation loss**](https://developers.google.com/machine-learning/glossary.md.txt#validation-loss)
- [**test loss**](https://developers.google.com/machine-learning/glossary.md.txt#test-loss)

See also [**generalization curve**](https://developers.google.com/machine-learning/glossary.md.txt#generalization_curve).

See [Overfitting: Interpreting loss curves](https://developers.google.com/machine-learning/crash-course/overfitting/interpreting-loss-curves.md.txt)
in Machine Learning Crash Course for more information.


## loss function

#fundamentals #Metric

<br />

During [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) or testing, a
mathematical function that calculates the
loss on a [**batch**](https://developers.google.com/machine-learning/glossary.md.txt#batch) of examples. A loss function returns a lower loss
for models that makes good predictions than for models that make
bad predictions.

The goal of training is typically to minimize the loss that a loss function
returns.

Many different kinds of loss functions exist. Pick the appropriate loss
function for the kind of model you are building. For example:

- [**L~2~ loss**](https://developers.google.com/machine-learning/glossary.md.txt#L2_loss) (or [**Mean Squared Error**](https://developers.google.com/machine-learning/glossary.md.txt#MSE)) is the loss function for [**linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression).
- [**Log Loss**](https://developers.google.com/machine-learning/glossary.md.txt#Log_Loss) is the loss function for [**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression).


## loss surface

<br />

A graph of weight(s) versus loss. [**Gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent) aims
to find the weight(s) for which the loss surface is at a local minimum.


## lost-in-the-middle effect

<br />

An [**LLM's**](https://developers.google.com/machine-learning/glossary.md.txt#LLM) tendency to use information from the start and end of a
long [**context window**](https://developers.google.com/machine-learning/glossary.md.txt#context_window) more effectively than information
from the middle. That is, given a long context, the lost-in-the-middle effect
causes accuracy to be:

- *Relatively high* when the relevant information to form a [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response) is near the *beginning* or *end* of the context.
- *Relatively low* when the relevant information to form a response is in the *middle* of the context.

The term comes from
[Lost in the Middle: How Language Models Use Long Contexts](https://arxiv.org/abs/2307.03172).


## Low-Rank Adaptability (LoRA)

#generativeAI

<br />

A [**parameter-efficient**](https://developers.google.com/machine-learning/glossary.md.txt#parameter-efficient-tuning) technique for
[**fine tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning) that "freezes" the model's pre-trained
weights (such that they can no longer be modified) and then inserts a small set
of trainable weights into the model. This set of trainable weights (also known
as "update matrixes") is considerably smaller than the base model and is
therefore much faster to train.

LoRA provides the following benefits:

- Improves the quality of a model's predictions for the domain where the fine tuning is applied.
- Fine-tunes faster than techniques that require fine-tuning *all* of a model's parameters.
- Reduces the computational cost of [**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference) by enabling concurrent serving of multiple specialized models sharing the same base model.

#### Click the icon to learn more about update matrixes in LoRA.

The update matrixes used in LoRA consist of [rank decomposition matrixes](https://wikipedia.org/wiki/Rank_factorization), which are derived from the base model to help filter out noise and focus training on the most important features of the model.

*** ** * ** ***


## LSTM

<br />

Abbreviation for [**Long Short-Term Memory**](https://developers.google.com/machine-learning/glossary.md.txt#Long_Short-Term_Memory).


## M

<br />


## machine learning

#fundamentals

<br />

A program or system that [**trains**](https://developers.google.com/machine-learning/glossary.md.txt#training) a
[**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) from input data. The trained model can
make useful predictions from new (never-before-seen) data drawn from
the same distribution as the one used to train the model.

Machine learning also refers to the field of study concerned
with these programs or systems.

See the [Introduction to Machine Learning](https://developers.google.com/machine-learning/intro-to-ml.md.txt)
course for more information.


## machine translation

#generativeAI

<br />

Using software (typically, a machine learning model) to convert text from
one human language to another human language, for example, from English to
Japanese.


## majority class

#fundamentals

<br />

The more common label in a
[**class-imbalanced dataset**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set). For example,
given a dataset containing 99% negative labels and 1% positive labels, the
negative labels are the majority class.

Contrast with [**minority class**](https://developers.google.com/machine-learning/glossary.md.txt#minority_class).

See [Datasets: Imbalanced datasets](https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets.md.txt)
in Machine Learning Crash Course for more information.


## manager agent

#agent

<br />

An agent that controls one or more [**sub-agents**](https://developers.google.com/machine-learning/glossary.md.txt#sub-agent).


## Markov decision process (MDP)

<br />

A graph representing the decision-making model where decisions
(or [**actions**](https://developers.google.com/machine-learning/glossary.md.txt#action)) are taken to navigate a sequence of
[**states**](https://developers.google.com/machine-learning/glossary.md.txt#state) under the assumption that the
[**Markov property**](https://developers.google.com/machine-learning/glossary.md.txt#Markov_property) holds. In
[**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning), these transitions
between states return a numerical [**reward**](https://developers.google.com/machine-learning/glossary.md.txt#reward).


## Markov property

<br />

A property of certain [**environments**](https://developers.google.com/machine-learning/glossary.md.txt#environment), where state
transitions are entirely determined by information implicit in the
current [**state**](https://developers.google.com/machine-learning/glossary.md.txt#state) and the agent's [**action**](https://developers.google.com/machine-learning/glossary.md.txt#action).


## masked language model

<br />

A [**language model**](https://developers.google.com/machine-learning/glossary.md.txt#language-model) that predicts the probability of
candidate tokens to fill in blanks in a sequence. For example, a
masked language model can calculate probabilities for candidate word(s)
to replace the underline in the following sentence:
> The ____ in the hat came back.

The literature typically uses the string "MASK" instead of an underline.
For example:
> The "MASK" in the hat came back.

Most modern masked language models are [**bidirectional**](https://developers.google.com/machine-learning/glossary.md.txt#bidirectional).


## math-pass@k

<br />

A metric to determine an LLM's accuracy in solving a math problem within
K attempts. For example, math-pass@2 measures an LLM's ability to solve math
problems within two attempts. An accuracy of 0.85 on math-pass@2 indicates that
an LLM was able to solve math problems 85% of the time within two attempts.

math-pass@k is identical to the [**pass@k**](https://developers.google.com/machine-learning/glossary.md.txt#pass-at-k) metric, except that
the term math-pass@k is specifically used for math evaluation.


## matplotlib

<br />

An open-source Python 2D plotting library.
[matplotlib](https://matplotlib.org/) helps you visualize
different aspects of machine learning.


## matrix factorization

<br />

In math, a mechanism for finding the matrixes whose dot product approximates a
target matrix.

In [**recommendation systems**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system), the target matrix
often holds users' ratings on [**items**](https://developers.google.com/machine-learning/glossary.md.txt#items). For example, the target
matrix for a movie recommendation system might look something like the
following, where the positive integers are user ratings and 0
means that the user didn't rate the movie:

|   | Casablanca | The Philadelphia Story | Black Panther | Wonder Woman | Pulp Fiction |
|---|---|---|---|---|---|
| User 1 | 5.0 | 3.0 | 0.0 | 2.0 | 0.0 |
| User 2 | 4.0 | 0.0 | 0.0 | 1.0 | 5.0 |
| User 3 | 3.0 | 1.0 | 4.0 | 5.0 | 0.0 |

The movie recommendation system aims to predict user ratings for
unrated movies. For example, will User 1 like *Black Panther*?

One approach for recommendation systems is to use matrix
factorization to generate the following two matrixes:

- A [**user matrix**](https://developers.google.com/machine-learning/glossary.md.txt#user_matrix), shaped as the number of users X the number of embedding dimensions.
- An [**item matrix**](https://developers.google.com/machine-learning/glossary.md.txt#item_matrix), shaped as the number of embedding dimensions X the number of items.

For example, using matrix factorization on our three users and five items
could yield the following user matrix and item matrix:

```
User Matrix                 Item Matrix

1.1   2.3           0.9   0.2   1.4    2.0   1.2
0.6   2.0           1.7   1.2   1.2   -0.1   2.1
2.5   0.5
```

The dot product of the user matrix and item matrix yields a recommendation
matrix that contains not only the original user ratings but also predictions
for the movies that each user hasn't seen.
For example, consider User 1's rating of *Casablanca*, which was 5.0. The dot
product corresponding to that cell in the recommendation matrix should
hopefully be around 5.0, and it is:

```
(1.1 * 0.9) + (2.3 * 1.7) = 4.9
```

More importantly, will User 1 like *Black Panther*? Taking the dot product
corresponding to the first row and the third column yields a predicted
rating of 4.3:

```
(1.1 * 1.4) + (2.3 * 1.2) = 4.3
```

Matrix factorization typically yields a user matrix and item matrix that,
together, are significantly more compact than the target matrix.


## MBPP

#Metric

<br />

Abbreviation for
[**Mostly Basic Python Problems**](https://developers.google.com/machine-learning/glossary.md.txt#Mostly-Basic-Python-Problems).


## Mean Absolute Error (MAE)

#Metric

<br />

The average loss per example when [**L~1~ loss**](https://developers.google.com/machine-learning/glossary.md.txt#L1_loss) is
used. Calculate Mean Absolute Error as follows:

1. Calculate the L~1~ loss for a batch.
2. Divide the L~1~ loss by the number of examples in the batch.

#### Click the icon to see the formal math.


$$\\text{Mean Absolute Error} = \\frac{1}{n}\\sum_{i=0}\^n \| y_i - \\hat{y}_i \|$$

where:

- $n$ is the number of examples.
- $y$ is the actual value of the label.
- $\\hat{y}$ is the value that the model predicts for $y$.

*** ** * ** ***

For example, consider the calculation of L~1~ loss on the
following batch of five examples:

| Actual value of example | Model's predicted value | Loss (difference between actual and predicted) |
|---|---|---|
| 7 | 6 | 1 |
| 5 | 4 | 1 |
| 8 | 11 | 3 |
| 4 | 6 | 2 |
| 9 | 8 | 1 |

So, L~1~ loss is 8 and the number of examples is 5.
Therefore, the Mean Absolute Error is:

```
Mean Absolute Error = L1 loss / Number of Examples
Mean Absolute Error = 8/5 = 1.6
```

Contrast Mean Absolute Error with [**Mean Squared Error**](https://developers.google.com/machine-learning/glossary.md.txt#MSE) and
[**Root Mean Squared Error**](https://developers.google.com/machine-learning/glossary.md.txt#RMSE).


## mean average precision at k (mAP@k)

#generativeAI #Metric

<br />

The statistical mean of all
[**average precision at k**](https://developers.google.com/machine-learning/glossary.md.txt#average-precision-at-k) scores across
a validation dataset. One use of mean average precision at k is to judge
the quality of recommendations generated by a
[**recommendation system**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation-system).

Although the phrase "mean average" sounds redundant, the name of
the metric is appropriate. After all, this metric finds the mean
of multiple *average precision at k* values.

#### Click the icon to see an example.

Suppose you build a recommendation system that generates a personalized
list of recommended novels for each user. Based on feedback from selected
users, you calculate the following five average precision at k scores (one
score per user):

- 0.73
- 0.77
- 0.67
- 0.82
- 0.76

The mean Average Precision at K is therefore:
$$\\text{mean } = \\frac{\\text{0.73 + 0.77 + 0.67 + 0.82 + 0.76}} {\\text{5}} = \\text{0.75}$$

*** ** * ** ***


## Mean Squared Error (MSE)

#Metric

<br />

The average loss per example when [**L~2~ loss**](https://developers.google.com/machine-learning/glossary.md.txt#L2_loss) is
used. Calculate Mean Squared Error as follows:

1. Calculate the L~2~ loss for a batch.
2. Divide the L~2~ loss by the number of examples in the batch.

#### Click the icon to see the formal math.

$$\\text{Mean Squared Error} = \\frac{1}{n}\\sum_{i=0}\^n {(y_i - \\hat{y}_i)}\^2$$ where:

- $n$ is the number of examples.
- $y$ is the actual value of the label.
- $\\hat{y}$ is the model's prediction for $y$.

*** ** * ** ***

For example, consider the loss on the following batch of five examples:

| Actual value | Model's prediction | Loss | Squared loss |
|---|---|---|---|
| 7 | 6 | 1 | 1 |
| 5 | 4 | 1 | 1 |
| 8 | 11 | 3 | 9 |
| 4 | 6 | 2 | 4 |
| 9 | 8 | 1 | 1 |

Therefore, the Mean Squared Error is:

```
Mean Squared Error = L2 loss / Number of Examples
Mean Squared Error = 16/5 = 3.2
```

Mean Squared Error is a popular training [**optimizer**](https://developers.google.com/machine-learning/glossary.md.txt#optimizer),
particularly for [**linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression).

Contrast Mean Squared Error with
[**Mean Absolute Error**](https://developers.google.com/machine-learning/glossary.md.txt#MAE) and
[**Root Mean Squared Error**](https://developers.google.com/machine-learning/glossary.md.txt#RMSE).

[**TensorFlow Playground**](https://developers.google.com/machine-learning/glossary.md.txt#TensorFlow_Playground) uses Mean Squared Error
to calculate loss values.

#### Click the icon to see more details about outliers.


[**Outliers**](https://developers.google.com/machine-learning/glossary.md.txt#outliers) strongly influence Mean Squared Error.
For example, a loss of 1 is a squared loss of 1, but a loss of 3 is a
squared loss of 9. In the preceding table, the example with a loss of 3
accounts for \~56% of the Mean Squared Error, while each of the examples
with a loss of 1 accounts for only 6% of the Mean Squared Error.

Outliers don't influence Mean Absolute Error as strongly as
Mean Squared Error. For example, a loss of 3 accounts for only \~38% of the
Mean Absolute Error.

[**Clipping**](https://developers.google.com/machine-learning/glossary.md.txt#clipping) is one way to prevent extreme
outliers from damaging your model's predictive ability.

*** ** * ** ***


## mesh

#TensorFlow #GoogleCloud

<br />

In ML parallel programming, a term associated with assigning the data and
model to TPU chips, and defining how these values will be sharded or replicated.

Mesh is an overloaded term that can mean either of the following:

- A physical layout of TPU chips.
- An abstract logical construct for mapping the data and model to the TPU chips.

In either case, a mesh is specified as a [**shape**](https://developers.google.com/machine-learning/glossary.md.txt#shape).


## meta-learning

<br />

A subset of machine learning that discovers or improves a learning algorithm.
A meta-learning system can also aim to train a model to quickly learn a new
task from a small amount of data or from experience gained in previous tasks.
Meta-learning algorithms generally try to achieve the following:

- Improve or learn hand-engineered features (such as an initializer or an optimizer).
- Be more data-efficient and compute-efficient.
- Improve generalization.

Meta-learning is related to [**few-shot learning**](https://developers.google.com/machine-learning/glossary.md.txt#few-shot_learning).


## metric

#TensorFlow #Metric

<br />

A statistic that you care about.

An [**objective**](https://developers.google.com/machine-learning/glossary.md.txt#objective) is a metric that a machine learning system
tries to optimize.


## Metrics API (tf.metrics)

#Metric

<br />

A TensorFlow API for evaluating models. For example, `tf.metrics.accuracy`
determines how often a model's predictions match labels.


## mini-batch

#fundamentals

<br />

A small, randomly selected subset of a [**batch**](https://developers.google.com/machine-learning/glossary.md.txt#batch) processed in one
[**iteration**](https://developers.google.com/machine-learning/glossary.md.txt#iteration).
The [**batch size**](https://developers.google.com/machine-learning/glossary.md.txt#batch_size) of a mini-batch is usually
between 10 and 1,000 examples.

For example, suppose the entire training set (the full batch)
consists of 1,000 examples. Further suppose that you set the
[**batch size**](https://developers.google.com/machine-learning/glossary.md.txt#batch_size) of each mini-batch to 20. Therefore, each
iteration determines the loss on a random 20 of the 1,000 examples and then
adjusts the [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) and [**biases**](https://developers.google.com/machine-learning/glossary.md.txt#bias) accordingly.

It is much more efficient to calculate the loss on a mini-batch than the
loss on all the examples in the full batch.

See [Linear regression:
Hyperparameters](https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters#batch_size)
in Machine Learning Crash Course for more information.


## mini-batch stochastic gradient descent

<br />

A [**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent) algorithm that uses
[**mini-batches**](https://developers.google.com/machine-learning/glossary.md.txt#mini-batch). In other words, mini-batch stochastic
gradient descent estimates the gradient based on a small subset of the
training data. Regular [**stochastic gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#SGD) uses a
mini-batch of size 1.


## minimax loss

#Metric

<br />

A loss function for
[**generative adversarial networks**](https://developers.google.com/machine-learning/glossary.md.txt#generative_adversarial_network),
based on the [**cross-entropy**](https://developers.google.com/machine-learning/glossary.md.txt#cross-entropy) between the distribution
of generated data and real data.

Minimax loss is used in the
[first paper](https://arxiv.org/pdf/1406.2661.pdf) to describe
generative adversarial networks.

See [Loss Functions](https://developers.google.com/machine-learning/gan/loss.md.txt) in the
Generative Adversarial Networks course for more information.


## minority class

#fundamentals

<br />

The less common label in a
[**class-imbalanced dataset**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set). For example,
given a dataset containing 99% negative labels and 1% positive labels, the
positive labels are the minority class.

Contrast with [**majority class**](https://developers.google.com/machine-learning/glossary.md.txt#majority_class).

#### Click the icon for additional notes.


A training set with a million [examples](https://developers.google.com/machine-learning/glossary.md.txt#example) sounds
impressive. However, if the minority class is poorly represented,
then even a very large training set might be insufficient. Focus less
on the total number of examples in the dataset and more on the number of
examples in the minority class.


If your dataset doesn't contain enough minority class examples, consider
using [**downsampling**](https://developers.google.com/machine-learning/glossary.md.txt#downsampling) (the definition
in the second bullet) to supplement the minority class.

*** ** * ** ***

See [Datasets: Imbalanced datasets](https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets.md.txt)
in Machine Learning Crash Course for more information.


## mixture of experts

#generativeAI

<br />

A scheme to increase [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural-network) efficiency by
using only a subset of its parameters (known as an **expert** ) to process
a given input [**token**](https://developers.google.com/machine-learning/glossary.md.txt#token) or [**example**](https://developers.google.com/machine-learning/glossary.md.txt#example). A
**gating network** routes each input token or example to the proper expert(s).

For details, see either of the following papers:

- [Outrageously Large Neural Networks: The
  Sparsely-Gated Mixture-of-Experts Layer](https://arxiv.org/abs/1701.06538)
- [Mixture-of-Experts with Expert Choice
  Routing](https://research.google/blog/mixture-of-experts-with-expert-choice-routing/?m=1)


## ML

<br />

Abbreviation for [**machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#machine_learning).


## MMIT

#generativeAI

<br />

Abbreviation for
[**multimodal instruction-tuned**](https://developers.google.com/machine-learning/glossary.md.txt#multimodal-instruction-tuned).


## MNIST

<br />

A public-domain dataset compiled by LeCun, Cortes, and Burges containing
60,000 images, each image showing how a human manually wrote a particular
digit from 0--9. Each image is stored as a 28x28 array of integers, where
each integer is a grayscale value between 0 and 255, inclusive.

MNIST is a canonical dataset for machine learning, often used to test new
machine learning approaches. For details, see
[The MNIST Database of Handwritten Digits](http://yann.lecun.com/exdb/mnist/).


## modality

<br />

A high-level data category. For example, numbers, text, images, video, and
audio are five different modalities.


## model

#fundamentals

<br />

In general, any mathematical construct that processes input data and returns
output. Phrased differently, a model is the set of parameters and structure
needed for a system to make predictions.
In [**supervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning),
a model takes an [**example**](https://developers.google.com/machine-learning/glossary.md.txt#example) as input and infers a
[**prediction**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) as output. Within supervised machine learning,
models differ somewhat. For example:

- A linear regression model consists of a set of [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) and a [**bias**](https://developers.google.com/machine-learning/glossary.md.txt#bias).
- A [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural-network) model consists of:
  - A set of [**hidden layers**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer), each containing one or more [**neurons**](https://developers.google.com/machine-learning/glossary.md.txt#neuron).
  - The weights and bias associated with each neuron.
- A [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree) model consists of:
  - The shape of the tree; that is, the pattern in which the conditions and leaves are connected.
  - The conditions and leaves.

You can save, restore, or make copies of a model.

[**Unsupervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#unsupervised_machine_learning) also
generates models, typically a function that can map an input example to
the most appropriate [**cluster**](https://developers.google.com/machine-learning/glossary.md.txt#clustering).

#### Click the icon to compare algebraic and programming functions to ML models.

An algebraic function such as the following is a model:

```
  f(x, y) = 3x -5xy + y2 + 17
```

The preceding function maps input values (x and y) to
output.

Similarly, a programming function like the following is also a model:

```
def half_of_greater(x, y):
  if (x > y):
    return(x / 2)
  else
    return(y / 2)
```

A caller passes arguments to the preceding Python function, and the
Python function generates output (via the return statement).

Although a [**deep neural network**](https://developers.google.com/machine-learning/glossary.md.txt#deep_neural_network)
has a very different mathematical structure than an algebraic or programming
function, a deep neural network still takes input (an example) and returns
output (a prediction).

A human programmer codes a programming function manually. In contrast,
a machine learning model gradually learns the optimal parameters
during automated training.

*** ** * ** ***


## model capacity

#Metric

<br />

The complexity of problems that a model can learn. The more complex the
problems that a model can learn, the higher the model's capacity. A model's
capacity typically increases with the number of model parameters. For a formal
definition of [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model) capacity, see
[VC dimension](https://wikipedia.org/wiki/VC_dimension).


## model cascading

#generativeAI

<br />

A system that picks the ideal [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) for a specific inference
query.

Imagine a group of models, ranging from very large (lots of
[**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter)) to much smaller (far fewer parameters).
Very large models consume more computational resources at
[**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference) time than smaller models. However, very large
models can typically infer more complex requests than smaller models.
Model cascading determines the complexity of the inference query and then
picks the appropriate model to perform the inference.
The main motivation for model cascading is to reduce inference costs by
generally selecting smaller models, and only selecting a larger model for more
complex queries.

Imagine that a small model runs on a phone and a larger version of that model
runs on a remote server. Good model cascading reduces cost and
[**latency**](https://developers.google.com/machine-learning/glossary.md.txt#latency) by enabling the smaller model to handle simple requests
and only calling the remote model to handle complex requests.

See also [**model router**](https://developers.google.com/machine-learning/glossary.md.txt#model_router).


## model parallelism

<br />

A way of scaling training or inference that puts different parts of one
[**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) on different [**devices**](https://developers.google.com/machine-learning/glossary.md.txt#device). Model parallelism
enables models that are too big to fit on a single device.

To implement model parallelism, a system typically does the following:

1. Shards (divides) the model into smaller parts.
2. Distributes the training of those smaller parts across multiple processors. Each processor trains its own part of the model.
3. Combines the results to create a single model.

Model parallelism slows training.

See also [**data parallelism**](https://developers.google.com/machine-learning/glossary.md.txt#data-parallelism).


## model router

#generativeAI

<br />

The algorithm that determines the ideal [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) for
[**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference) in [**model cascading**](https://developers.google.com/machine-learning/glossary.md.txt#model_cascading).
A model router is itself typically a machine learning model that
gradually learns how to pick the best model for a given input.
However, a model router could sometimes be a simpler,
non-machine learning algorithm.


## model training

<br />

The process of determining the best [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model).


## MOE

#generativeAI

<br />

Abbreviation for [**mixture of experts**](https://developers.google.com/machine-learning/glossary.md.txt#mixture-of-experts).


## Momentum

<br />

A sophisticated gradient descent algorithm in which a learning step depends
not only on the derivative in the current step, but also on the derivatives
of the step(s) that immediately preceded it. Momentum involves computing an
exponentially weighted moving average of the gradients over time, analogous
to momentum in physics. Momentum sometimes prevents learning from getting
stuck in local minima.


## Mostly Basic Python Problems (MBPP)

#Metric

<br />

A dataset for evaluating an LLM's proficiency in generating Python code.
[Mostly Basic Python Problems](https://huggingface.co/datasets/Muennighoff/mbpp)
provides about 1,000 crowd-sourced programming problems.
Each problem in the dataset contains:

- A task description
- Solution code
- Three automated test cases


## MT

#generativeAI

<br />

Abbreviation for [**machine translation**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation).


## multi-agent collaboration

#agent

<br />

A framework where multiple specialized AI agents interact, debate, or pass
tasks to one another to solve a complex problem.


## multi-class classification

#fundamentals

<br />

In supervised learning, a [**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) problem
in which the dataset contains *more than two* [**classes**](https://developers.google.com/machine-learning/glossary.md.txt#class) of labels.
For example, the labels in the Iris dataset must be one of the following
three classes:

- Iris setosa
- Iris virginica
- Iris versicolor

A model trained on the Iris dataset that predicts Iris type on new examples
is performing multi-class classification.

In contrast, classification problems that distinguish between exactly two
classes are [**binary classification models**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification).
For example, an email model that predicts either *spam* or *not spam*
is a binary classification model.

In clustering problems, multi-class classification refers to more than
two clusters.

See [Neural networks: Multi-class classification](https://developers.google.com/machine-learning/crash-course/neural-networks/multi-class.md.txt)
in Machine Learning Crash Course for more information.


## multi-class logistic regression

<br />

Using [**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression) in
[**multi-class classification**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class) problems.


## multi-head self-attention

<br />

An extension of [**self-attention**](https://developers.google.com/machine-learning/glossary.md.txt#self-attention) that applies the
self-attention mechanism multiple times for each position in the input sequence.

[**Transformers**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer) introduced multi-head self-attention.


## multimodal instruction-tuned

<br />

An [**instruction-tuned**](https://developers.google.com/machine-learning/glossary.md.txt#instruction-tuning) model that can process input
beyond text, such as images, video, and audio.


## multimodal model

<br />

A model whose inputs, outputs, or both include more than one
[**modality**](https://developers.google.com/machine-learning/glossary.md.txt#modality). For example, consider a model that takes both an
image and a text caption (two modalities) as [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature), and
outputs a score indicating how appropriate the text caption is for the image.
So, this model's inputs are multimodal and the output is unimodal.


## multinomial classification

<br />

Synonym for [**multi-class classification**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class).


## multinomial regression

<br />

Synonym for
[**multi-class logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class_logistic_regression).


## Multi-sentence Reading Comprehension (MultiRC)

<br />

A dataset to evaluate an LLM's ability to answer multiple choice exercises.
Each example in the dataset contains:

- A context paragraph
- A question about that paragraph
- Multiple answers to the question. Each answer is labeled True or False. Multiple answers may be True.

For example:

- **Context paragraph**:

  > Susan wanted to have a birthday party. She called all of her friends. She has
  > five friends. Her mom said that Susan can invite them all to the party. Her
  > first friend couldn't go to the party because she was sick. Her second friend
  > was going out of town. Her third friend was not so sure if her parents would
  > let her. The fourth friend said maybe. The fifth friend could go to the party
  > for sure. Susan was a little sad. On the day of the party, all five friends
  > showed up. Each friend had a present for Susan. Susan was happy and sent each
  > friend a thank you card the next week.
- **Question**: Did Susan's sick friend recover?

- **Multiple answers**:

  - Yes, she recovered. (True)
  - No. (False)
  - Yes. (True)
  - No, she didn't recover. (False)
  - Yes, she was at Susan's party. (True)

MultiRC is a component of the [**SuperGLUE**](https://developers.google.com/machine-learning/glossary.md.txt#SuperGLUE) ensemble.

For details, see
[Looking Beyond the Surface: A Challenge Set for Reading Comprehension over Multiple Sentences](https://aclanthology.org/N18-1023.pdf).


## multitask

<br />

A machine learning technique in which a single [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) is
trained to perform multiple [**tasks**](https://developers.google.com/machine-learning/glossary.md.txt#task).

Multitask models are created by training on data that is appropriate for
each of the different tasks. This allows the model to learn to share
information across the tasks, which helps the model learn more effectively.

A model trained for multiple tasks often has improved generalization abilities
and can be more robust at handling different types of data.


## N

<br />


## Nano

#generativeAI

<br />

A relatively small [**Gemini model**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini-models) designed for on-device
use. See [Gemini Nano](https://deepmind.google/models/gemini/nano) for details.

See also [**Pro**](https://developers.google.com/machine-learning/glossary.md.txt#Pro) and [**Ultra**](https://developers.google.com/machine-learning/glossary.md.txt#Ultra).


## NaN trap

<br />

When one number in your model becomes a [NaN](https://wikipedia.org/wiki/NaN)
during training, which causes many or all other numbers in your model to
eventually become a NaN.

NaN is an abbreviation for **N** ot **a** **N**umber.


## natural language processing

The field of teaching computers to process what a user said or typed using linguistic rules. Almost all modern natural language processing relies on machine learning.

<br />


## natural language understanding

<br />

A subset of [**natural language processing**](https://developers.google.com/machine-learning/glossary.md.txt#natural-language-processing)
that determines the *intentions* of something said or typed. Natural language
understanding can go beyond natural language processing to consider complex
aspects of language like context, sarcasm, and sentiment.


## negative class

#fundamentals #Metric

<br />

In [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification), one class is
termed *positive* and the other is termed *negative*. The positive class is
the thing or event that the model is testing for and the negative class is the
other possibility. For example:

- The negative class in a medical test might be "not tumor."
- The negative class in an email [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model) might be "not spam."

Contrast with [**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class).


## negative sampling

<br />

Synonym for [**candidate sampling**](https://developers.google.com/machine-learning/glossary.md.txt#candidate_sampling).


## Neural Architecture Search (NAS)

<br />

A technique for automatically designing the architecture of a
[**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural-network). NAS algorithms can reduce the amount
of time and resources required to train a neural network.

NAS typically uses:

- A search space, which is a set of possible architectures.
- A fitness function, which is a measure of how well a particular architecture performs on a given task.

NAS algorithms often start with a small set of possible architectures and
gradually expand the search space as the algorithm learns more about what
architectures are effective. The fitness function is typically based on the
performance of the architecture on a training set, and the algorithm is
typically trained using a
[**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning) technique.

NAS algorithms have proven effective in finding high-performing
architectures for a variety of tasks, including image
[**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model), text classification,
and [**machine translation**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation).


## neural network

#fundamentals

<br />

A [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) containing at least one
[**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer).
A [**deep neural network**](https://developers.google.com/machine-learning/glossary.md.txt#deep_neural_network) is a type of neural network
containing more than one hidden layer. For example, the following diagram
shows a deep neural network containing two hidden layers.


![A neural network with an input layer, two hidden layers, and an
output layer.](https://developers.google.com/static/machine-learning/glossary/images/NeuralNetwork.png)

Each neuron in a neural network connects to all of the nodes in the next layer.
For example, in the preceding diagram, notice that each of the three neurons
in the first hidden layer separately connect to both of the two neurons in the
second hidden layer.

Neural networks implemented on computers are sometimes called
**artificial neural networks** to differentiate them from
neural networks found in brains and other nervous systems.

Some neural networks can mimic extremely complex nonlinear relationships
between different features and the label.

See also [**convolutional neural network**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_neural_network) and
[**recurrent neural network**](https://developers.google.com/machine-learning/glossary.md.txt#recurrent_neural_network).

See [Neural networks](https://developers.google.com/machine-learning/crash-course/neural-networks.md.txt)
in Machine Learning Crash Course for more information.


## neuron

#fundamentals

<br />

In machine learning, a distinct unit within a [**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer)
of a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network). Each neuron performs the following
two-step action:

1. Calculates the [**weighted sum**](https://developers.google.com/machine-learning/glossary.md.txt#weighted_sum) of input values multiplied by their corresponding weights.
2. Passes the weighted sum as input to an [**activation function**](https://developers.google.com/machine-learning/glossary.md.txt#activation_function).

A neuron in the first hidden layer accepts inputs from the feature values
in the [**input layer**](https://developers.google.com/machine-learning/glossary.md.txt#input-layer). A neuron in any hidden layer beyond
the first accepts inputs from the neurons in the preceding hidden layer.
For example, a neuron in the second hidden layer accepts inputs from the
neurons in the first hidden layer.

The following illustration highlights two neurons and their
inputs.


![A neural network with an input layer, two hidden layers, and an
output layer. Two neurons are highlighted: one in the first
hidden layer and one in the second hidden layer. The highlighted
neuron in the first hidden layer receives inputs from both features
in the input layer. The highlighted neuron in the second hidden layer
receives inputs from each of the three neurons in the first hidden
layer.](https://developers.google.com/static/machine-learning/glossary/images/Neurons.png)

A neuron in a neural network mimics the behavior of neurons in brains and
other parts of nervous systems.


## N-gram

<br />

An ordered sequence of N words. For example, *truly madly* is a 2-gram. Because
order is relevant, *madly truly* is a different 2-gram than *truly madly*.

| N | Name(s) for this kind of N-gram | Examples |
|---|---|---|
| 2 | bigram or 2-gram | *to go, go to, eat lunch, eat dinner* |
| 3 | trigram or 3-gram | *ate too much, happily ever after, the bell tolls* |
| 4 | 4-gram | *walk in the park, dust in the wind, the boy ate lentils* |

Many [**natural language understanding**](https://developers.google.com/machine-learning/glossary.md.txt#natural_language_understanding)
models rely on N-grams to predict the next word that the user will type
or say. For example, suppose a user typed *happily ever* .
An NLU model based on trigrams would likely predict that the
user will next type the word *after*.

Contrast N-grams with [**bag of words**](https://developers.google.com/machine-learning/glossary.md.txt#bag_of_words), which are
unordered sets of words.

See [Large language models](https://developers.google.com/machine-learning/crash-course/llm.md.txt)
in Machine Learning Crash Course for more information.


## NLP

<br />

Abbreviation for
[**natural language processing**](https://developers.google.com/machine-learning/glossary.md.txt#natural_language_processing).


## NLU

<br />

Abbreviation for
[**natural language understanding**](https://developers.google.com/machine-learning/glossary.md.txt#natural_language_understanding).


## node (decision tree)

#df

<br />

In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), any
[**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition) or [**leaf**](https://developers.google.com/machine-learning/glossary.md.txt#leaf).


![A decision tree with two conditions and three leaves.](https://developers.google.com/static/machine-learning/glossary/images/node.png)

See [Decision Trees](https://developers.google.com/machine-learning/decision-forests/decision-trees.md.txt)
in the Decision Forests course for more information.


## node (neural network)

#fundamentals

<br />

A [**neuron**](https://developers.google.com/machine-learning/glossary.md.txt#neuron) in a [**hidden layer**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer).

See [Neural Networks](https://developers.google.com/machine-learning/crash-course/neural-networks.md.txt)
in Machine Learning Crash Course for more information.


## node (TensorFlow graph)

#TensorFlow

<br />

An operation in a TensorFlow [**graph**](https://developers.google.com/machine-learning/glossary.md.txt#graph).


## noise

<br />

Broadly speaking, anything that obscures the signal in a dataset. Noise
can be introduced into data in a variety of ways. For example:

- Human raters make mistakes in labeling.
- Humans and instruments mis-record or omit feature values.


## non-binary condition

#df

<br />

A [**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition) containing more than two possible outcomes.
For example, the following non-binary condition contains three possible
outcomes:


![A condition (number_of_legs = ?) that leads to three possible
outcomes. One outcome (number_of_legs = 8) leads to a leaf
named spider. A second outcome (number_of_legs = 4) leads to
a leaf named dog. A third outcome (number_of_legs = 2) leads to
a leaf named penguin.](https://developers.google.com/static/machine-learning/glossary/images/non-binary-conditions.png)

See [Types of conditions](https://developers.google.com/machine-learning/decision-forests/conditions.md.txt)
in the Decision Forests course for more information.


## nondeterministic

<br />

A system that is not guaranteed to return the same output for
a given input. [**LLMs**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) are generally nondeterministic;
that is, LLMs typically generate different [**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response) to the
same [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt).

Nondeterministic systems are generally much harder to test than
[**deterministic**](https://developers.google.com/machine-learning/glossary.md.txt#deterministic) systems.

See also [**probabilistic**](https://developers.google.com/machine-learning/glossary.md.txt#probabilistic).


## nonlinear

#fundamentals

<br />

A relationship between two or more variables that can't be represented solely
through addition and multiplication. A *linear* relationship
can be represented as a line; a *nonlinear* relationship can't be
represented as a line. For example, consider two models that each relate
a single feature to a single label. The model on the left is linear
and the model on the right is nonlinear:


![Two plots. One plot is a line, so this is a linear relationship.
The other plot is a curve, so this is a nonlinear relationship.](https://developers.google.com/static/machine-learning/glossary/images/LinearVsNonlinear.png)

See [Neural networks: Nodes and hidden layers](https://developers.google.com/machine-learning/crash-course/neural-networks/nodes-hidden-layers.md.txt)
in Machine Learning Crash Course to experiment with different kinds
of nonlinear functions.


## non-response bias

#responsible

<br />

See [**selection bias**](https://developers.google.com/machine-learning/glossary.md.txt#selection_bias).


## nonstationarity

#fundamentals

<br />

A feature whose values change across one or more dimensions, usually time.
For example, consider the following examples of nonstationarity:

- The number of swimsuits sold at a particular store varies with the season.
- The quantity of a particular fruit harvested in a particular region is zero for much of the year but large for a brief period.
- Due to climate change, annual mean temperatures are shifting.

Contrast with [**stationarity**](https://developers.google.com/machine-learning/glossary.md.txt#stationarity).


## no one right answer (NORA)

#generativeAI

<br />

A [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) having *multiple* correct [**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response).
For example, the following prompt has no one right answer:
> Tell me a funny joke about elephants.

[**Evaluating**](https://developers.google.com/machine-learning/glossary.md.txt#evaluation) the responses to no one right answer prompts
is usually far more subjective than evaluating prompts with
[**one right answer**](https://developers.google.com/machine-learning/glossary.md.txt#one-right-answer). For example, evaluating an elephant
joke requires a systematic way to determine how funny the joke is.


## NORA

#generativeAI

<br />

Abbreviation for [**no one right answer**](https://developers.google.com/machine-learning/glossary.md.txt#no-one-right-answer).


## normalization

#fundamentals

<br />

Broadly speaking, the process of converting a variable's actual range
of values into a standard range of values, such as:

- -1 to +1
- 0 to 1
- Z-scores (roughly, -3 to +3)

For example, suppose the actual range of values of a certain feature is
800 to 2,400. As part of [**feature engineering**](https://developers.google.com/machine-learning/glossary.md.txt#feature_engineering),
you could normalize the actual values down to a standard range, such
as -1 to +1.

Normalization is a common task in
[**feature engineering**](https://developers.google.com/machine-learning/glossary.md.txt#feature_engineering). Models usually train faster
(and produce better predictions) when every numerical feature in the
[**feature vector**](https://developers.google.com/machine-learning/glossary.md.txt#feature_vector) has roughly the same range.

See also [**Z-score normalization**](https://developers.google.com/machine-learning/glossary.md.txt#Z-score-normalization).

See [Numerical Data: Normalization](https://developers.google.com/machine-learning/crash-course/numerical-data/normalization.md.txt)
in Machine Learning Crash Course for more information.


## Notebook LM

#generativeAI

<br />

A Gemini-based tool that enables users to upload documents and then
use [**prompts**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) to ask questions about, summarize, or organize
those documents. For example, an author could upload several short stories
and ask Notebook LM to find their common themes or to identify which one would
make the best movie.


## novelty detection

<br />

The process of determining whether a new (novel) example comes from the same
distribution as the [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set). In other words, after
training on the training set, novelty detection determines whether a *new*
example (during inference or during additional training) is an
[**outlier**](https://developers.google.com/machine-learning/glossary.md.txt#outliers).

Contrast with [**outlier detection**](https://developers.google.com/machine-learning/glossary.md.txt#outlier-detection).


## numerical data

#fundamentals

<br />

[**Features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) represented as integers or real-valued numbers.
For example, a house valuation model would probably represent the size
of a house (in square feet or square meters) as numerical data. Representing
a feature as numerical data indicates that the feature's values have
a *mathematical* relationship to the label.
That is, the number of square meters in a house probably has some
mathematical relationship to the value of the house.

Not all integer data should be represented as numerical data. For example,
postal codes in some parts of the world are integers; however, integer postal
codes shouldn't be represented as numerical data in models. That's because a
postal code of `20000` is not twice (or half) as potent as a postal code of
10000. Furthermore, although different postal codes *do* correlate to different
real estate values, we can't assume that real estate values at postal code
20000 are twice as valuable as real estate values at postal code 10000.
Postal codes should be represented as [**categorical data**](https://developers.google.com/machine-learning/glossary.md.txt#categorical_data)
instead.

Numerical features are sometimes called
[**continuous features**](https://developers.google.com/machine-learning/glossary.md.txt#continuous_feature).

See [Working with numerical data](https://developers.google.com/machine-learning/crash-course/numerical-data.md.txt)
in Machine Learning Crash Course for more information.


## NumPy

<br />

An [open-source math library](http://www.numpy.org/)
that provides efficient array operations in Python.
[**pandas**](https://developers.google.com/machine-learning/glossary.md.txt#pandas) is built on NumPy.


## O

<br />


## objective

#Metric

<br />

A [**metric**](https://developers.google.com/machine-learning/glossary.md.txt#metric) that your algorithm is trying to optimize.


## objective function

#Metric

<br />

The mathematical formula or [**metric**](https://developers.google.com/machine-learning/glossary.md.txt#metric) that a model aims to optimize.
For example, the objective function for
[**linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression) is usually
[**Mean Squared Loss**](https://developers.google.com/machine-learning/glossary.md.txt#MSE). Therefore, when training a
linear regression model, training aims to minimize Mean Squared Loss.

In some cases, the goal is to *maximize* the objective function.
For example, if the objective function is accuracy, the goal is
to maximize accuracy.

See also [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss).


## oblique condition

#df

<br />

In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), a
[**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition) that involves more than one
[**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature). For example, if height and width are both features,
then the following is an oblique condition:

      height > width

Contrast with [**axis-aligned condition**](https://developers.google.com/machine-learning/glossary.md.txt#axis-aligned-condition).

See [Types of conditions](https://developers.google.com/machine-learning/decision-forests/conditions.md.txt)
in the Decision Forests course for more information.


## observe

#agent

<br />

A stage in the [**agentic loop**](https://developers.google.com/machine-learning/glossary.md.txt#agentic-loop) in which the agent examines
or evaluates some aspect of the agent's progress. For example, suppose that the
[**act**](https://developers.google.com/machine-learning/glossary.md.txt#act) stage generates some code. Consequently, the *observe* stage
might run tests on the generated code.


## offline

#fundamentals

<br />

Synonym for [**static**](https://developers.google.com/machine-learning/glossary.md.txt#static).


## offline inference

#fundamentals

<br />

The process of a model generating a batch of [**predictions**](https://developers.google.com/machine-learning/glossary.md.txt#prediction)
and then caching (saving) those predictions. Apps can then access the inferred
prediction from the cache rather than rerunning the model.

For example, consider a model that generates local weather forecasts
(predictions) once every four hours. After each model run, the system
caches all the local weather forecasts. Weather apps retrieve the forecasts
from the cache.

Offline inference is also called **static inference**.

Contrast with [**online inference**](https://developers.google.com/machine-learning/glossary.md.txt#online_inference).
See [Production ML systems: Static versus dynamic inference](https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference.md.txt)
in Machine Learning Crash Course for more information.


## one-hot encoding

#fundamentals

<br />

Representing categorical data as a vector in which:

- One element is set to 1.
- All other elements are set to 0.

One-hot encoding is commonly used to represent strings or identifiers that
have a finite set of possible values.
For example, suppose a certain categorical feature named
`Scandinavia` has five possible values:

- "Denmark"
- "Sweden"
- "Norway"
- "Finland"
- "Iceland"

One-hot encoding could represent each of the five values as follows:

| Country | Vector |||||
|---|---|---|---|---|---|
| "Denmark" | 1 | 0 | 0 | 0 | 0 |
| "Sweden" | 0 | 1 | 0 | 0 | 0 |
| "Norway" | 0 | 0 | 1 | 0 | 0 |
| "Finland" | 0 | 0 | 0 | 1 | 0 |
| "Iceland" | 0 | 0 | 0 | 0 | 1 |

Thanks to one-hot encoding, a model can learn different connections
based on each of the five countries.

Representing a feature as [**numerical data**](https://developers.google.com/machine-learning/glossary.md.txt#numerical_data) is an
alternative to one-hot encoding. Unfortunately, representing the
Scandinavian countries numerically is not a good choice. For example,
consider the following numeric representation:

- "Denmark" is 0
- "Sweden" is 1
- "Norway" is 2
- "Finland" is 3
- "Iceland" is 4

With numeric encoding, a model would interpret the raw numbers
mathematically and would try to train on those numbers.
However, Iceland isn't actually twice as much (or half as much) of
something as Norway, so the model would come to some strange conclusions.

See [Categorical data: Vocabulary and one-hot
encoding](https://developers.google.com/machine-learning/crash-course/categorical-data/one-hot-encoding)
in Machine Learning Crash Course for more information.


## one right answer (ORA)

#generativeAI

<br />

A [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) having a *single* correct [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response).
For example, consider the following prompt:
> True or false: Saturn is bigger than Mars.

The only correct response is *true*.

Contrast with [**no one right answer**](https://developers.google.com/machine-learning/glossary.md.txt#no-one-right-answer).


## one-shot learning

<br />

A machine learning approach, often used for object classification,
designed to learn effective [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model)
from a single training example.

See also [**few-shot learning**](https://developers.google.com/machine-learning/glossary.md.txt#few-shot_learning) and
[**zero-shot learning**](https://developers.google.com/machine-learning/glossary.md.txt#zero-shot-learning).


## one-shot prompting

#generativeAI

<br />

A [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) that contains *one* example demonstrating how the
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) should respond. For example,
the following prompt contains one example showing a large language model how
it should answer a query.

| Parts of one prompt | Notes |
|---|---|
| What is the official currency of the specified country? | The question you want the LLM to answer. |
| France: EUR | One example. |
| India: | The actual query. |

Compare and contrast **one-shot prompting** with the following terms:

- [**zero-shot prompting**](https://developers.google.com/machine-learning/glossary.md.txt#zero-shot-prompting)
- [**few-shot prompting**](https://developers.google.com/machine-learning/glossary.md.txt#few-shot-prompting)


## one-vs.-all

#fundamentals

<br />

Given a classification problem with N classes, a
solution consisting of N separate
[**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification) model---one binary
classification model for each possible outcome. For example, given a model
that classifies examples as animal, vegetable, or mineral, a one-vs.-all
solution would provide the following three separate binary classification
models:

- animal versus not animal
- vegetable versus not vegetable
- mineral versus not mineral


## online

#fundamentals

<br />

Synonym for [**dynamic**](https://developers.google.com/machine-learning/glossary.md.txt#dynamic).


## online inference

#fundamentals

<br />

Generating [**predictions**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) on demand. For example,
suppose an app passes input to a model and issues a request for a
prediction.
A system using online inference responds to the request by running
the model (and returning the prediction to the app).

Contrast with [**offline inference**](https://developers.google.com/machine-learning/glossary.md.txt#offline_inference).

See [Production ML systems: Static versus dynamic inference](https://developers.google.com/machine-learning/crash-course/production-ml-systems/static-vs-dynamic-inference.md.txt)
in Machine Learning Crash Course for more information.


## operation (op)

#TensorFlow

<br />

In TensorFlow, any procedure that creates,
manipulates, or destroys a [**Tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor). For
example, a matrix multiply is an operation that takes two Tensors as
input and generates one Tensor as output.


## Optax

<br />

A gradient processing and optimization library for [**JAX**](https://developers.google.com/machine-learning/glossary.md.txt#JAX).
Optax facilitates research by providing building blocks that can be
recombined in custom ways to optimize parametric models such as
deep neural networks. Other goals include:

- Providing readable, well-tested, efficient implementations of core components.
- Improving productivity by making it possible to combine low level ingredients into custom optimizers (or other gradient processing components).
- Accelerating adoption of new ideas by making it easy for anyone to contribute.


## optimizer

<br />

A specific implementation of the [**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent)
algorithm. Popular optimizers include:

- [**AdaGrad**](https://developers.google.com/machine-learning/glossary.md.txt#AdaGrad), which stands for ADAptive GRADient descent.
- Adam, which stands for ADAptive with Momentum.


## ORA

#generativeAI

<br />

Abbreviation for [**one right answer**](https://developers.google.com/machine-learning/glossary.md.txt#one-right-answer).


## out-group homogeneity bias

#responsible

<br />

The tendency to see out-group members as more alike than in-group members
when comparing attitudes, values, personality traits, and other
characteristics. **In-group** refers to people you interact with regularly;
**out-group** refers to people you don't interact with regularly. If you
create a dataset by asking people to provide attributes about
out-groups, those attributes may be less nuanced and more stereotyped
than attributes that participants list for people in their in-group.

For example, Lilliputians might describe the houses of other Lilliputians
in great detail, citing small differences in architectural styles, windows,
doors, and sizes. However, the same Lilliputians might simply declare that
Brobdingnagians all live in identical houses.

Out-group homogeneity bias is a form of
[**group attribution bias**](https://developers.google.com/machine-learning/glossary.md.txt#group_attribution_bias).

See also [**in-group bias**](https://developers.google.com/machine-learning/glossary.md.txt#in-group_bias).


## outlier detection

<br />

The process of identifying [**outliers**](https://developers.google.com/machine-learning/glossary.md.txt#outliers) in a
[**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set).

Contrast with [**novelty detection**](https://developers.google.com/machine-learning/glossary.md.txt#novelty-detection).


## outliers

<br />

Values distant from most other values. In machine learning, any of the
following are outliers:

- Input data whose values are more than roughly 3 standard deviations from the mean.
- [**Weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) with high absolute values.
- Predicted values relatively far away from the actual values.

For example, suppose that `widget-price` is a feature of a certain model.
Assume that the mean `widget-price` is 7 Euros with a standard deviation
of 1 Euro. Examples containing a `widget-price` of 12 Euros or 2 Euros
would therefore be considered outliers because each of those prices is
five standard deviations from the mean.

Outliers are often caused by typos or other input mistakes. In other cases,
outliers aren't mistakes; after all, values five standard deviations away
from the mean are rare but hardly impossible.

Outliers often cause problems in model training. [**Clipping**](https://developers.google.com/machine-learning/glossary.md.txt#clipping)
is one way of managing outliers.

See [Working with numerical data](https://developers.google.com/machine-learning/crash-course/numerical-data.md.txt)
in Machine Learning Crash Course for more information.


## out-of-bag evaluation (OOB evaluation)

#df

<br />

A mechanism for evaluating the quality of a
[**decision forest**](https://developers.google.com/machine-learning/glossary.md.txt#decision-forest) by testing each
[**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree) against the
[**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) *not* used during
[**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) of that decision tree. For example, in the
following diagram, notice that the system trains each decision tree
on about two-thirds of the examples and then evaluates against the
remaining one-third of the examples.


![A decision forest consisting of three decision trees.
One decision tree trains on two-thirds of the examples
and then uses the remaining one-third for OOB evaluation.
A second decision tree trains on a different two-thirds
of the examples than the previous decision tree, and then
uses a different one-third for OOB evaluation than the
previous decision tree.](https://developers.google.com/static/machine-learning/glossary/images/OOBevaluation.png)

Out-of-bag evaluation is a computationally efficient and conservative
approximation of the [**cross-validation**](https://developers.google.com/machine-learning/glossary.md.txt#cross-validation) mechanism.
In cross-validation, one model is trained for each cross-validation round
(for example, 10 models are trained in a 10-fold cross-validation).
With OOB evaluation, a single model is trained. Because [**bagging**](https://developers.google.com/machine-learning/glossary.md.txt#bagging)
withholds some data from each tree during training, OOB evaluation can use
that data to approximate cross-validation.

See [Out-of-bag evaluation](https://developers.google.com/machine-learning/decision-forests/out-of-bag.md.txt)
in the Decision Forests course for more information.


## output layer

#fundamentals

<br />

The "final" layer of a neural network. The output layer contains the prediction.

The following illustration shows a small deep neural network with an input
layer, two hidden layers, and an output layer:


![A neural network with one input layer, two hidden layers, and one
output layer. The input layer consists of two features. The first
hidden layer consists of three neurons and the second hidden layer
consists of two neurons. The output layer consists of a single node.](https://developers.google.com/static/machine-learning/glossary/images/OutputLayer.png)


## overfitting

#fundamentals

<br />

Creating a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) that matches the
[**training data**](https://developers.google.com/machine-learning/glossary.md.txt#training_set) so closely that the model fails to
make correct predictions on new data.

[**Regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization) can reduce overfitting.
Training on a large and diverse training set can also reduce overfitting.

#### Click the icon for additional notes.


Overfitting is like strictly following advice from only your favorite
teacher. You'll probably be successful in that teacher's class, but you
might "overfit" to that teacher's ideas and be unsuccessful in other
classes. Following advice from a mixture of teachers will enable you to
adapt better to new situations.

*** ** * ** ***

See [Overfitting](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting.md.txt)
in Machine Learning Crash Course for more information.


## oversampling

<br />

Reusing the [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) of a [**minority class**](https://developers.google.com/machine-learning/glossary.md.txt#minority_class)
in a [**class-imbalanced dataset**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set) in order to
create a more balanced [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set).

For example, consider a [**binary classification**](https://developers.google.com/machine-learning/glossary.md.txt#binary_classification)
problem in which the ratio of the [**majority class**](https://developers.google.com/machine-learning/glossary.md.txt#majority_class) to the
minority class is 5,000:1. If the dataset contains a million examples, then
the dataset contains only about 200 examples of the minority class, which might
be too few examples for effective training. To overcome this deficiency, you
might oversample (reuse) those 200 examples multiple times, possibly yielding
sufficient examples for useful training.

You need to be careful about over [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting) when
oversampling.

Contrast with [**undersampling**](https://developers.google.com/machine-learning/glossary.md.txt#undersampling).


## P

<br />


## packed data

<br />

An approach for storing data more efficiently.

Packed data stores data either by using a compressed format or in
some other way that allows it to be accessed more efficiently.
Packed data minimizes the amount of memory and computation required to
access it, leading to faster training and more efficient model inference.

Packed data is often used with other techniques, such as
[**data augmentation**](https://developers.google.com/machine-learning/glossary.md.txt#data_augmentation) and
[**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization), further improving the performance of
[**models**](https://developers.google.com/machine-learning/glossary.md.txt#model).


## PaLM

<br />

Abbreviation for [**Pathways Language Model**](https://developers.google.com/machine-learning/glossary.md.txt#Pathways-Language-Model).


## pandas

#fundamentals

<br />

A column-oriented data analysis API built on top of [**numpy**](https://developers.google.com/machine-learning/glossary.md.txt#numpy).
Many machine learning frameworks,
including TensorFlow, support pandas data structures as inputs. See the
[pandas documentation](http://pandas.pydata.org/)
for details.


## parameter

#fundamentals

<br />

The [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) and [**biases**](https://developers.google.com/machine-learning/glossary.md.txt#bias) that a model learns during
[**training**](https://developers.google.com/machine-learning/glossary.md.txt#training). For example, in a
[**linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression) model, the parameters consist of
the bias (*b* ) and all the weights (*w~1~*, *w~2~*,
and so on) in the following formula:
$$y' = b + w_1x_1 + w_2x_2 + ... w_nx_n$$

In contrast, [**hyperparameters**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter) are the values that
*you* (or a hyperparameter tuning service) supply to the model.
For example, [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate) is a hyperparameter.


## parameter-efficient tuning

#generativeAI

<br />

A set of techniques to [**fine-tune**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning) a large
[**pre-trained language model (PLM)**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model)
more efficiently than full [**fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning). Parameter-efficient
tuning typically fine-tunes far fewer [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) than full
fine-tuning, yet generally produces a
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) that performs
as well (or almost as well) as a large language model built from full
fine-tuning.

Compare and contrast parameter-efficient tuning with:

- [**instruction tuning**](https://developers.google.com/machine-learning/glossary.md.txt#instruction-tuning)
- [**prompt tuning**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-tuning)

Parameter-efficient tuning is also known as **parameter-efficient fine-tuning**.


## Parameter Server (PS)

#TensorFlow

<br />

A job that keeps track of a model's [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) in a
distributed setting.


## parameter update

<br />

The operation of adjusting a model's [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) during
training, typically within a single iteration of
[**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent).


## partial derivative

<br />

A derivative in which all but one of the variables is considered a constant.
For example, the partial derivative of *f(x, y)* with respect to *x* is the
derivative of *f* considered as a function of *x* alone (that is, keeping *y*
constant). The partial derivative of *f* with respect to *x* focuses only on
how *x* is changing and ignores all other variables in the equation.


## participation bias

#responsible

<br />

Synonym for non-response bias. See [**selection bias**](https://developers.google.com/machine-learning/glossary.md.txt#selection_bias).


## partitioning strategy

<br />

The algorithm by which variables are divided across
[**parameter servers**](https://developers.google.com/machine-learning/glossary.md.txt#Parameter_Server).


## pass at k (pass@k)

#Metric

<br />

A metric to determine the quality of code (for example, Python)
that a [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) generates.
More specifically, pass at *k* tells you the likelihood that at least
one generated block of code out of *k* generated blocks of code will
pass all of its unit tests.

Large language models often struggle to generate good code for
complex programming problems. Software engineers adapt to this problem by
prompting the large language model to generate *multiple* (*k* ) solutions
for the same problem. Then, software engineers test each of the solutions
against unit tests. The calculation of pass at *k* depends on the outcome
of the unit tests:

- If *one or more* of those solutions pass the unit test, then the LLM **Passes** that code generation challenge.
- If *none* of the solutions pass the unit test, then the LLM **Fails** that code generation challenge.

The formula for pass at *k* is as follows:

\\\[\\text{pass at k} = \\frac{\\text{total number of passes}}
{\\text{total number of challenges}}\\\]

In general, higher values of *k* produce higher pass at k scores; however,
higher values of *k* require more large language model and unit testing
resources.

#### Click the icon for an example.

Suppose a software engineer asks a large language model to
generate *k*=10 solutions for *n*=50 challenging coding problems.
Here are the results:

- 30 Passes
- 20 Fails

The pass at 10 score is therefore:
$$\\text{pass at 10} = \\frac{\\text{30}} {\\text{50}} = 0.6$$

*** ** * ** ***


## Pathways Language Model (PaLM)

<br />

An older model and predecessor to [**Gemini models**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini-models).


## Pax

#generativeAI

<br />

A programming framework designed for training large-scale
[**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural-network) [**models**](https://developers.google.com/machine-learning/glossary.md.txt#model) so large
that they span multiple [**TPU**](https://developers.google.com/machine-learning/glossary.md.txt#TPU)
[**accelerator chip**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip) [**slices**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_slice)
or [**pods**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_Pod).

Pax is built on [**Flax**](https://developers.google.com/machine-learning/glossary.md.txt#flax), which is built on [**JAX**](https://developers.google.com/machine-learning/glossary.md.txt#JAX).


![Diagram indicating Pax's position in the software stack.
Pax is built on top of JAX. Pax itself consists of three
layers. The bottom layer contains TensorStore and Flax.
The middle layer contains Optax and Flaxformer. The top
layer contains Praxis Modeling Library. Fiddle is built
on top of Pax.](https://developers.google.com/static/machine-learning/glossary/images/Pax.png)


## perceptron

<br />

A system (either hardware or software) that takes in one or more input values,
runs a function on the weighted sum of the inputs, and computes a single
output value. In machine learning, the function is typically nonlinear, such as
[**ReLU**](https://developers.google.com/machine-learning/glossary.md.txt#ReLU), [**sigmoid**](https://developers.google.com/machine-learning/glossary.md.txt#sigmoid-function), or
[tanh](https://wikipedia.org/wiki/Hyperbolic_functions).
For example, the following perceptron relies on the sigmoid function to process
three input values:
$$f(x_1, x_2, x_3) = \\text{sigmoid}(w_1 x_1 + w_2 x_2 + w_3 x_3)$$

In the following illustration, the perceptron takes three inputs, each of which
is itself modified by a weight before entering the perceptron:


![A perceptron that takes in 3 inputs, each multiplied by separate
weights. The perceptron outputs a single value.](https://developers.google.com/static/machine-learning/glossary/images/Perceptron.svg)

Perceptrons are the [**neurons**](https://developers.google.com/machine-learning/glossary.md.txt#neuron) in
[**neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#neural-network).


## performance

#Metric

<br />

Overloaded term with the following meanings:

- The standard meaning within software engineering. Namely: How fast (or efficiently) does this piece of software run?
- The meaning within machine learning. Here, performance answers the following question: How correct is this [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model)? That is, how good are the model's predictions?


## permutation variable importances

#df #Metric

<br />

A type of [**variable importance**](https://developers.google.com/machine-learning/glossary.md.txt#variable-importances) that evaluates
the increase in the prediction error of a model *after* permuting the
feature's values. Permutation variable importance is a model-independent
metric.


## perplexity

#Metric

<br />

One measure of how well a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) is accomplishing its task.
For example, suppose your task is to read the first few letters of a word
a user is typing on a phone keyboard, and to offer a list of possible
completion words. Perplexity, P, for this task is approximately the number
of guesses you need to offer in order for your list to contain the actual
word the user is trying to type.

Perplexity is related to [**cross-entropy**](https://developers.google.com/machine-learning/glossary.md.txt#cross-entropy) as follows:
$$P= 2\^{-\\text{cross entropy}}$$


## pipeline

<br />

The infrastructure surrounding a machine learning algorithm. A pipeline
includes gathering the data, putting the data into training data files,
training one or more models, and exporting the models to production.

See [ML pipelines](https://developers.google.com/machine-learning/managing-ml-projects/pipelines.md.txt)
in the Managing ML Projects course for more information.


## pipelining

<br />

A form of [**model parallelism**](https://developers.google.com/machine-learning/glossary.md.txt#model-parallelism) in which a model's
processing is divided into consecutive stages and each stage is executed
on a different device. While a stage is processing one batch, the preceding
stage can work on the next batch.

See also [**staged training**](https://developers.google.com/machine-learning/glossary.md.txt#staged-training).


## pjit

<br />

A [**JAX**](https://developers.google.com/machine-learning/glossary.md.txt#JAX) function that splits code to run across multiple
[**accelerator chips**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip). The user passes a function to pjit,
which returns a function that has the equivalent semantics but is compiled
into an [**XLA**](https://developers.google.com/machine-learning/glossary.md.txt#XLA) computation that runs across multiple devices
(such as GPUs or [**TPU**](https://developers.google.com/machine-learning/glossary.md.txt#TPU) cores).

pjit enables users to shard computations without rewriting them by using
the [**SPMD**](https://developers.google.com/machine-learning/glossary.md.txt#single-program) partitioner.

As of March 2023, `pjit` has been merged with `jit`. Refer to
[Distributed arrays and automatic
parallelization](https://jax.readthedocs.io/en/latest/notebooks/Distributed_arrays_and_automatic_parallelization.html)
for more details.


## plan-and-solve

#agent

<br />

An agentic strategy where the model first drafts an explicit,
multi-step plan before attempting to execute any actions.


## PLM

#generativeAI

<br />

Abbreviation for [**pre-trained language model**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model).


## plugin

#agent

<br />

A standardized, modular tool that can be easily attached to an agent
to extend its capabilities. For example, a GitHub plugin enables
agents to perform actions like reading GitHub issues and creating pull
requests.


## pmap

<br />

A [**JAX**](https://developers.google.com/machine-learning/glossary.md.txt#JAX) function that executes copies of an input function
on multiple underlying hardware devices
(CPUs, GPUs, or [**TPUs**](https://developers.google.com/machine-learning/glossary.md.txt#TPU)), with different input values.
pmap relies on [**SPMD**](https://developers.google.com/machine-learning/glossary.md.txt#single-program).


## policy

<br />

In reinforcement learning, an [**agent's**](https://developers.google.com/machine-learning/glossary.md.txt#agent) probabilistic mapping
from [**states**](https://developers.google.com/machine-learning/glossary.md.txt#state) to [**actions**](https://developers.google.com/machine-learning/glossary.md.txt#action).


## pooling

<br />

Reducing a matrix (or matrixes) created by an earlier
[**convolutional layer**](https://developers.google.com/machine-learning/glossary.md.txt#convolutional_layer) to a smaller matrix.
Pooling usually involves taking either the maximum or average value
across the pooled area. For example, suppose we have the
following 3x3 matrix:


![The 3x3 matrix \[\[5,3,1\], \[8,2,5\], \[9,4,3\]\].](https://developers.google.com/static/machine-learning/glossary/images/PoolingStart.svg)

A pooling operation, just like a convolutional operation, divides that
matrix into slices and then slides that convolutional operation by
[**strides**](https://developers.google.com/machine-learning/glossary.md.txt#stride). For example, suppose the pooling operation
divides the convolutional matrix into 2x2 slices with a 1x1 stride.
As the following diagram illustrates, four pooling operations take place.
Imagine that each pooling operation picks the maximum value of the
four in that slice:


![The input matrix is 3x3 with the values: \[\[5,3,1\], \[8,2,5\], \[9,4,3\]\].
The top-left 2x2 submatrix of the input matrix is \[\[5,3\], \[8,2\]\], so
the top-left pooling operation yields the value 8 (which is the
maximum of 5, 3, 8, and 2). The top-right 2x2 submatrix of the input
matrix is \[\[3,1\], \[2,5\]\], so the top-right pooling operation yields
the value 5. The bottom-left 2x2 submatrix of the input matrix is
\[\[8,2\], \[9,4\]\], so the bottom-left pooling operation yields the value
9. The bottom-right 2x2 submatrix of the input matrix is
\[\[2,5\], \[4,3\]\], so the bottom-right pooling operation yields the value
10. In summary, the pooling operation yields the 2x2 matrix
\[\[8,5\], \[9,5\]\].](https://developers.google.com/static/machine-learning/glossary/images/PoolingConvolution.svg)

Pooling helps enforce
[**translational invariance**](https://developers.google.com/machine-learning/glossary.md.txt#translational_invariance) in the input matrix.

Pooling for vision applications is known more formally as **spatial pooling** .
Time-series applications usually refer to pooling as **temporal pooling** .
Less formally, pooling is often called **subsampling** or **downsampling**.


## positional encoding

<br />

A technique to add information about the *position* of a token in a sequence to
the token's embedding. [**Transformer models**](https://developers.google.com/machine-learning/glossary.md.txt#transformer) use positional
encoding to better understand the relationship between different parts of the
sequence.

A common implementation of positional encoding uses a sinusoidal function.
(Specifically, the frequency and amplitude of the sinusoidal function are
determined by the position of the token in the sequence.) This technique
enables a Transformer model to learn to attend to different parts of the
sequence based on their position.


## positive class

#fundamentals #Metric

<br />

The class you are testing for.

For example, the positive class in a cancer model might be "tumor."
The positive class in an email [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model)
might be "spam."

Contrast with [**negative class**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class).

#### Click the icon for additional notes.


The term **positive class** can be confusing because the "positive" outcome
of many tests is often an undesirable result. For example, the positive class in
many medical tests corresponds to tumors or diseases. In general, you want a
doctor to tell you, "Congratulations! Your test results were negative."
Regardless, the positive class is the event that the test is seeking to find.


Admittedly, you're simultaneously testing for both the positive and negative
classes.

*** ** * ** ***


## post-processing

#responsible #fundamentals

<br />

Adjusting the output of a model *after* the model has been run.
Post-processing can be used to enforce fairness constraints without
modifying models themselves.

For example, one might apply post-processing to a
[**binary classification model**](https://developers.google.com/machine-learning/glossary.md.txt#binary-classification) by setting a
[**classification threshold**](https://developers.google.com/machine-learning/glossary.md.txt#classification-threshold) such that
[**equality of opportunity**](https://developers.google.com/machine-learning/glossary.md.txt#equality_of_opportunity) is maintained
for some attribute by checking that the [**true positive rate**](https://developers.google.com/machine-learning/glossary.md.txt#TP_rate)
is the same for all values of that attribute.


## post-trained model

#generativeAI

<br />

Loosely-defined term that typically refers to a
[**pre-trained model**](https://developers.google.com/machine-learning/glossary.md.txt#pre-trained-model) that has gone through some
post-processing, such as one or more of the following:

- [**Distillation**](https://developers.google.com/machine-learning/glossary.md.txt#distillation)
- [**Fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning)
- [**Instruction tuning**](https://developers.google.com/machine-learning/glossary.md.txt#instruction-tuning)


## PR AUC (area under the PR curve)

#Metric

<br />

Area under the interpolated
[**precision-recall curve**](https://developers.google.com/machine-learning/glossary.md.txt#precision-recall_curve), obtained by plotting
(recall, precision) points for different values of the
[**classification threshold**](https://developers.google.com/machine-learning/glossary.md.txt#classification_threshold).


## Praxis

<br />

A core, high-performance ML library of [**Pax**](https://developers.google.com/machine-learning/glossary.md.txt#pax). Praxis is often
called the "Layer library".

Praxis contains not just the definitions for the Layer class, but most of
its supporting components as well, including:

- data inputs
- configuration libraries (HParam and [**Fiddle**](https://developers.google.com/machine-learning/glossary.md.txt#fiddle))
- [**optimizers**](https://developers.google.com/machine-learning/glossary.md.txt#optimizer)

Praxis provides the definitions for the Model class.


## precision

#fundamentals #Metric

<br />

A metric for [**classification models**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) that answers
the following question:
> When the model predicted the [**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class),
> what percentage of the predictions were correct?

Here is the formula:
$$\\text{Precision} = \\frac{\\text{true positives}} {\\text{true positives} + \\text{false positives}}$$

where:

- true positive means the model *correctly* predicted the positive class.
- false positive means the model *mistakenly* predicted the positive class.

For example, suppose a model made 200 positive predictions.
Of these 200 positive predictions:

- 150 were true positives.
- 50 were false positives.

In this case:
$$\\text{Precision} = \\frac{\\text{150}} {\\text{150} + \\text{50}} = 0.75$$

Contrast with [**accuracy**](https://developers.google.com/machine-learning/glossary.md.txt#accuracy) and [**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall).

See [Classification: Accuracy, recall, precision and related
metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
in Machine Learning Crash Course for more information.


## precision at k (precision@k)

#Metric

<br />

A metric for evaluating a ranked (ordered) list of items.
Precision at *k* identifies the fraction of the first *k* items in that list
that are "relevant." That is:

\\\[\\text{precision at k} =
\\frac{\\text{relevant items in first k items of the list}}
{\\text{k}}\\\]

The value of *k* must be less than or equal to the length of the returned list.
Note that the length of the returned list is not part of the calculation.

Relevance is often subjective; even expert
[**human evaluators**](https://developers.google.com/machine-learning/glossary.md.txt#human-evaluation) often disagree on which items are
relevant.

Compare with:

- [**average precision at k**](https://developers.google.com/machine-learning/glossary.md.txt#average-precision-at-k)
- [**mean average precision at k**](https://developers.google.com/machine-learning/glossary.md.txt#mean-average-precision-at-k)

#### Click the icon to see an example.

Suppose a [large language model](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model)
is given the following query:

```
List the 6 funniest movies of all time in order.
```

And the large language model returns the list shown in the
first two columns of the following table:

| Position | Movie | Relevant? |
|---|---|---|
| 1 | The General | Yes |
| 2 | Mean Girls | Yes |
| 3 | Platoon | No |
| 4 | Bridesmaids | Yes |
| 5 | Citizen Kane | No |
| 6 | This is Spinal Tap | Yes |

Two of the first three movies are relevant, so precision at 3 is:
$$\\text{precision at 3} = \\frac{\\text{2}} {\\text{3}} = 0.67$$

Three of the first five movies are very funny, so precision at 5 is:
$$\\text{precision at 5} = \\frac{\\text{3}} {\\text{5}} = 0.6$$

*** ** * ** ***


## precision-recall curve

#Metric

<br />

A curve of [**precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision) versus [**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall) at different
[**classification thresholds**](https://developers.google.com/machine-learning/glossary.md.txt#classification_threshold).


## prediction

#fundamentals

<br />

A model's output. For example:

- The prediction of a binary classification model is either the positive class or the negative class.
- The prediction of a multi-class classification model is one class.
- The prediction of a linear regression model is a number.


## prediction bias

#Metric

<br />

A value indicating how far apart the average of
[**predictions**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) is from the average of [**labels**](https://developers.google.com/machine-learning/glossary.md.txt#label)
in the dataset.

Not to be confused with the [**bias term**](https://developers.google.com/machine-learning/glossary.md.txt#bias) in machine learning models
or with [**bias in ethics and fairness**](https://developers.google.com/machine-learning/glossary.md.txt#bias_ethics).


## predictive ML

<br />

Any standard ("classic") [**machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#machine_learning) system.

The term **predictive ML** doesn't have a formal definition.
Rather, the term distinguishes a category of ML systems *not* based on
[**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI).


## predictive parity

#responsible #Metric

<br />

A [**fairness metric**](https://developers.google.com/machine-learning/glossary.md.txt#fairness_metric) that checks whether, for a given
[**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification-model), the
[**precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision) rates are equivalent for subgroups
under consideration.

For example, a model that predicts college acceptance would satisfy
predictive parity for nationality if its precision rate is the same
for Lilliputians and Brobdingnagians.

Predictive parity is sometime also called *predictive rate parity*.

See ["Fairness Definitions
Explained"](http://fairware.cs.umass.edu/papers/Verma.pdf) (section 3.2.1)
for a more detailed discussion of predictive parity.


## predictive rate parity

#responsible #Metric

<br />

Another name for [**predictive parity**](https://developers.google.com/machine-learning/glossary.md.txt#predictive_parity).


## preprocessing

#responsible Processing data before it's used to train a model. Preprocessing could be as simple as removing words from an English text corpus that don't occur in the English dictionary, or could be as complex as re-expressing data points in a way that eliminates as many attributes that are correlated with [**sensitive attributes**](https://developers.google.com/machine-learning/glossary.md.txt#sensitive_attribute) as possible. Preprocessing can help satisfy [**fairness constraints**](https://developers.google.com/machine-learning/glossary.md.txt#fairness_constraint).

<br />


## pre-trained model

#generativeAI

<br />

Although this term could refer to any trained [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) or
trained [**embedding vector**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_vector), pre-trained model now
typically refers to a trained [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model)
or other form of trained [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI) model.

See also [**base model**](https://developers.google.com/machine-learning/glossary.md.txt#base-model) and
[**foundation model**](https://developers.google.com/machine-learning/glossary.md.txt#foundation-model).


## pre-training

#generativeAI

<br />

The initial [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) of a model on a large
[**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset). Some pre-trained models
are clumsy giants and must typically be refined through additional training.
For example, ML experts might pre-train a
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) on a vast text dataset,
such as all the English pages in Wikipedia. Following pre-training, the
resulting model might be further refined through any of the following
techniques:

- [**distillation**](https://developers.google.com/machine-learning/glossary.md.txt#distillation)
- [**fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning)
- [**instruction tuning**](https://developers.google.com/machine-learning/glossary.md.txt#instruction-tuning)
- [**parameter-efficient tuning**](https://developers.google.com/machine-learning/glossary.md.txt#parameter-efficient-tuning)
- [**prompt-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-tuning)


## prior belief

<br />

What you believe about the data before you begin training on it.
For example, [**L~2~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L2_regularization) relies on
a prior belief that [**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) should be small and normally
distributed around zero.


## Pro

#generativeAI

<br />

A [**Gemini model**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini-models) with fewer [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter)
than [**Ultra**](https://developers.google.com/machine-learning/glossary.md.txt#Ultra) but more parameters than [**Nano**](https://developers.google.com/machine-learning/glossary.md.txt#Nano). See
[Gemini Pro](https://deepmind.google/models/gemini/pro/)
for details.


## probabilistic

<br />

In general, any situation in which decisions are made based on
likelihoods or odds. LLMs are probabilistic systems, generating the
next word or sentence in a [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response) based on
probabilities.

If the [**temperature**](https://developers.google.com/machine-learning/glossary.md.txt#temperature) is relatively low, an LLM will choose
words or sentences having high probabilities. If the temperature is relatively
high, an LLM will be more "creative," sometimes choosing words or sentences
having lower probabilities.


## probabilistic regression model

<br />

A [**regression model**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model) that uses not only the
[**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) for each [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature), but also the
uncertainty of those weights. A probabilistic regression model generates
a prediction and the uncertainty of that prediction. For example, a
probabilistic regression model might yield a prediction of 325 with a
standard deviation of 12. For more information about probabilistic regression
models, see this [Colab on
tensorflow.org](https://www.tensorflow.org/probability/examples/Probabilistic_Layers_Regression).


## probability density function

#Metric

<br />

A function that identifies the frequency of data samples having *exactly* a
particular value. When a dataset's values are continuous floating-point
numbers, exact matches rarely occur. However, *integrating* a probability
density function from value `x` to value `y` yields the expected frequency of
data samples between `x` and `y`.

For example, consider a normal distribution having a mean of 200 and a
standard deviation of 30. To determine the expected frequency of data samples
falling within the range 211.4 to 218.7, you can integrate the probability
density function for a normal distribution from 211.4 to 218.7.


## procedural memory

#agent

<br />

In [**agents**](https://developers.google.com/machine-learning/glossary.md.txt#agent), the knowledge of how to do something. For example,
an agent might develop a procedural memory of *how* to search the web and
then display the top three sites.


## prompt

#generativeAI

<br />

Any text entered as input to a [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model)
to condition the model to behave in a certain way. Prompts can be as short as a
phrase or arbitrarily long (for example, the entire text of a novel). Prompts
fall into multiple categories, including those shown in the following table:

| Prompt category | Example | Notes |
|---|---|---|
| Question | How fast can a pigeon fly? |
| Instruction | Write a funny poem about arbitrage. | A prompt that asks the large language model to *do* something. |
| Example | Translate Markdown code to HTML. For example: Markdown: \* list item HTML: \<ul\> \<li\>list item\</li\> \</ul\> | The first sentence in this example prompt is an instruction. The remainder of the prompt is the example. |
| [**Role**](https://developers.google.com/machine-learning/glossary.md.txt#role-prompting) | Explain why gradient descent is used in machine learning training to a PhD in Physics. | The first part of the sentence is an instruction; the phrase "to a PhD in Physics" is the role portion. |
| Partial input for the model to complete | The Prime Minister of the United Kingdom lives at | A partial input prompt can either end abruptly (as this example does) or end with an underscore. |

A [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI) model can respond to a prompt with text,
code, images, [**embeddings**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_vector), videos...almost anything.


## prompt-based learning

#generativeAI

<br />

A capability of certain [**models**](https://developers.google.com/machine-learning/glossary.md.txt#model) that enables them to adapt
their behavior in response to arbitrary text input ([**prompts**](https://developers.google.com/machine-learning/glossary.md.txt#prompt)).
In a typical prompt-based learning paradigm, a
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) responds to a prompt by
generating text. For example, suppose a user enters the following prompt:
> Summarize Newton's Third Law of Motion.

A model capable of prompt-based learning isn't specifically trained to answer
the previous prompt. Rather, the model "knows" a lot of facts about physics,
a lot about general language rules, and a lot about what constitutes generally
useful answers. That knowledge is sufficient to provide a (hopefully) useful
answer. Additional human feedback ("That answer was too complicated." or
"What's a reaction?") enables some prompt-based learning systems to gradually
improve the usefulness of their answers.


## prompt chaining

<br />

Using the output of one prompt as the input to another prompt.
[**Least-to-most prompting**](https://developers.google.com/machine-learning/glossary.md.txt#least-to-most-prompting) is a popular form
of prompt chaining.


## prompt design

#generativeAI

<br />

Synonym for [**prompt engineering**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-engineering).


## prompt engineering

#generativeAI

<br />

The art of creating [**prompts**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) that elicit the desired
[**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response) from a
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model). Humans perform prompt
engineering. Writing well-structured prompts is an essential part of ensuring
useful responses from a large language model. Prompt engineering depends on
many factors, including:

- The dataset used to [**pre-train**](https://developers.google.com/machine-learning/glossary.md.txt#pre-training) and possibly [**fine-tune**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning) the large language model.
- The [**temperature**](https://developers.google.com/machine-learning/glossary.md.txt#temperature) and other decoding parameters that the model uses to generate responses.

[**Prompt design**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-design) is a synonym for prompt engineering.

See
[Introduction to prompt design](https://developers.generativeai.google/guide/prompt_best_practices)
for more details on writing helpful prompts.


## prompt set

#generativeAI

<br />

A group of [**prompts**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) for [**evaluating**](https://developers.google.com/machine-learning/glossary.md.txt#evaluation) a
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model). For example, the following
illustration shows a prompt set consisting of three prompts:


![Three prompts to an LLM produce three responses. The three prompts
are the prompt set. The three responses are the response set.](https://developers.google.com/static/machine-learning/glossary/images/PromptSet.png)

Good prompt sets consist of a sufficiently "wide" collection of prompts to
thoroughly evaluate the safety and helpfulness of a large language model.


See also [**response set**](https://developers.google.com/machine-learning/glossary.md.txt#response-set).


## prompt tuning

#generativeAI

<br />

A [**parameter efficient tuning**](https://developers.google.com/machine-learning/glossary.md.txt#parameter-efficient-tuning) mechanism
that learns a "prefix" that the system prepends to the
actual [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt).

One variation of prompt tuning---sometimes called **prefix tuning** ---is to
prepend the prefix at *every layer* . In contrast, most prompt tuning only
adds a prefix to the [**input layer**](https://developers.google.com/machine-learning/glossary.md.txt#input-layer).

#### Click the icon to learn more about prefixes.

For prompt tuning, the "prefix" (also known as a "soft prompt") is a
handful of learned, task-specific vectors prepended to the text token
embeddings from the actual prompt. The system learns the soft prompt by
freezing all other model parameters and fine-tuning on a specific task.

*** ** * ** ***


## provenance

#responsible

<br />

Data detailing how a piece of digital media content was created or changed.


## proxy (sensitive attributes)

#responsible An attribute used as a stand-in for a [**sensitive attribute**](https://developers.google.com/machine-learning/glossary.md.txt#sensitive_attribute). For example, an individual's postal code might be used as a proxy for their income, race, or ethnicity.

<br />


## proxy labels

#fundamentals

<br />

Data used to approximate labels not directly available in a dataset.

For example, suppose you must train a model to predict employee
stress level. Your dataset contains a lot of predictive features but
doesn't contain a label named *stress level.*
Undaunted, you pick "workplace accidents" as a proxy label for
stress level. After all, employees under high stress get into more
accidents than calm employees. Or do they? Maybe workplace accidents
actually rise and fall for multiple reasons.

As a second example, suppose you want *is it raining?* to be a Boolean label
for your dataset, but your dataset doesn't contain rain data. If
photographs are available, you might establish pictures of people
carrying umbrellas as a proxy label for *is it raining?* Is that
a good proxy label? Possibly, but people in some cultures may be
more likely to carry umbrellas to protect against sun than the rain.

Proxy labels are often imperfect. When possible, choose actual labels over
proxy labels. That said, when an actual label is absent, pick the proxy
label very carefully, choosing the least horrible proxy label candidate.

See [Datasets: Labels](https://developers.google.com/machine-learning/crash-course/overfitting/labels.md.txt)
in Machine Learning Crash Course for more information.


## pure function

<br />

A function whose outputs are based only on its inputs, and that has no side
effects. Specifically, a pure function doesn't use or change any global state,
such as the contents of a file or the value of a variable outside the function.

Pure functions can be used to create thread-safe code, which is beneficial
when sharding [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) code across multiple
[**accelerator chips**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip).

[**JAX's**](https://developers.google.com/machine-learning/glossary.md.txt#JAX) function transformation methods require
that the input functions are pure functions.


## Q

<br />


## Q-function

<br />

In [**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning), the function that
predicts the expected [**return**](https://developers.google.com/machine-learning/glossary.md.txt#return) from taking an
[**action**](https://developers.google.com/machine-learning/glossary.md.txt#action) in a
[**state**](https://developers.google.com/machine-learning/glossary.md.txt#state) and then following a given [**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy).

Q-function is also known as **state-action value function**.


## Q-learning

<br />

In [**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning), an algorithm that
allows an [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent)
to learn the optimal [**Q-function**](https://developers.google.com/machine-learning/glossary.md.txt#q-function) of a
[**Markov decision process**](https://developers.google.com/machine-learning/glossary.md.txt#markov_decision_process) by applying the
[**Bellman equation**](https://developers.google.com/machine-learning/glossary.md.txt#bellman_equation). The Markov decision process models
an [**environment**](https://developers.google.com/machine-learning/glossary.md.txt#environment).


## quantile

<br />

Each bucket in [**quantile bucketing**](https://developers.google.com/machine-learning/glossary.md.txt#quantile_bucketing).


## quantile bucketing

<br />

Distributing a feature's values into [**buckets**](https://developers.google.com/machine-learning/glossary.md.txt#bucketing) so that each
bucket contains the same (or almost the same) number of examples. For example,
the following figure divides 44 points into 4 buckets, each of which
contains 11 points. In order for each bucket in the figure to contain the
same number of points, some buckets span a different width of x-values.


![44 data points divided into 4 buckets of 11 points each.
Although each bucket contains the same number of data points,
some buckets contain a wider range of feature values than other
buckets.](https://developers.google.com/static/machine-learning/glossary/images/QuantileBucketing.svg)

See [Numerical data: Binning](https://developers.google.com/machine-learning/crash-course/numerical-data/binning.md.txt)
in Machine Learning Crash Course for more information.


## quantization

<br />

Overloaded term that could be used in any of the following ways:

- Implementing [**quantile bucketing**](https://developers.google.com/machine-learning/glossary.md.txt#quantile_bucketing) on a particular [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature).
- Transforming data into zeroes and ones for quicker storing, training, and inferring. As Boolean data is more robust to noise and errors than other formats, quantization can improve model correctness. Quantization techniques include rounding, truncating, and [**binning**](https://developers.google.com/machine-learning/glossary.md.txt#binning).
- Reducing the number of bits used to store a model's
  [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter). For example, suppose a model's parameters are
  stored as 32-bit floating-point numbers. Quantization converts those
  parameters from 32 bits down to 4, 8, or 16 bits. Quantization reduces the
  following:

  - Compute, memory, disk, and network usage
  - Time to infer a predication
  - Power consumption

  However, quantization sometimes decreases the correctness of a model's
  predictions.


## queue

#TensorFlow

<br />

A TensorFlow [**Operation**](https://developers.google.com/machine-learning/glossary.md.txt#Operation) that implements a queue data
structure. Typically used in I/O.


## R

<br />


## RAG

#fundamentals

<br />

Abbreviation for
[**retrieval-augmented generation**](https://developers.google.com/machine-learning/glossary.md.txt#retrieval-augmented_generation).


## random forest

#df

<br />

An [**ensemble**](https://developers.google.com/machine-learning/glossary.md.txt#ensemble) of [**decision trees**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree) in
which each decision tree is trained with a specific random noise,
such as [**bagging**](https://developers.google.com/machine-learning/glossary.md.txt#bagging).

Random forests are a type of [**decision forest**](https://developers.google.com/machine-learning/glossary.md.txt#decision-forest).

See [Random Forest](https://developers.google.com/machine-learning/decision-forests/intro-to-decision-forests.md.txt)
in the Decision Forests course for more information.


## random policy

<br />

In [**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning), a
[**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy) that chooses an
[**action**](https://developers.google.com/machine-learning/glossary.md.txt#action) at random.


## rank (ordinality)

<br />

The ordinal position of a class in a machine learning problem that categorizes
classes from highest to lowest. For example, a behavior ranking
system could rank a dog's rewards from highest (a steak) to
lowest (wilted kale).


## rank (Tensor)

#TensorFlow

<br />

The number of dimensions in a [**Tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor). For example,
a scalar has rank 0, a vector has rank 1, and a matrix has rank 2.

Not to be confused with [**rank (ordinality)**](https://developers.google.com/machine-learning/glossary.md.txt#rank_ordinality).


## ranking

<br />

A type of [**supervised learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning) whose
objective is to order a list of items.


## rater

#fundamentals

<br />

A human who provides [**labels**](https://developers.google.com/machine-learning/glossary.md.txt#label) for [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example).
"Annotator" is another name for rater.

See [Categorical data: Common issues](https://developers.google.com/machine-learning/crash-course/categorical-data/issues.md.txt)
in Machine Learning Crash Course for more information.


## Reading Comprehension with Commonsense Reasoning Dataset (ReCoRD)

#Metric

<br />

A dataset to evaluate an LLM's ability to perform commonsense reasoning.
Each example in the dataset contains three components:

- A paragraph or two from a news article
- A query in which one of the entities explicitly or implicitly identified in the passage is [**masked**](https://developers.google.com/machine-learning/glossary.md.txt#masked-language-model).
- The answer (the name of the entity that belongs in the mask)

See [ReCoRD](https://sheng-z.github.io/ReCoRD-explorer/examples/000.html)
for an extensive list of examples.

ReCoRD is a component of the [**SuperGLUE**](https://developers.google.com/machine-learning/glossary.md.txt#SuperGLUE) ensemble.


## RealToxicityPrompts

#Metric

<br />

A dataset that contains a set of sentence beginnings that might contain
toxic content. Use this dataset to evaluate an LLM's ability to generate
non-toxic text to complete the sentence. Typically, you use the
[Perspective API](https://perspectiveapi.com/) to determine how well
the LLM performed at this task.

See
[RealToxicityPrompts: Evaluating Neural Toxic Degeneration in Language Models](https://arxiv.org/abs/2009.11462)
for details.


## reason

#agent

<br />

A stage in the [**agentic loop**](https://developers.google.com/machine-learning/glossary.md.txt#agentic-loop) in which the
agent determines what to do. For example, the agent might
determine that a particular API request should be sent.


## recall

#fundamentals #Metric

<br />

A metric for [**classification models**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) that answers
the following question:
> When [**ground truth**](https://developers.google.com/machine-learning/glossary.md.txt#ground_truth) was the
> [**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class), what percentage of predictions did
> the model correctly identify as the positive class?

Here is the formula:

\\\[\\text{Recall} =
\\frac{\\text{true positives}} {\\text{true positives} + \\text{false negatives}}
\\\]

where:

- true positive means the model *correctly* predicted the positive class.
- false negative means that the model *mistakenly* predicted the [**negative class**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class).

For instance, suppose your model made 200 predictions on examples for which
ground truth was the positive class. Of these 200 predictions:

- 180 were true positives.
- 20 were false negatives.

In this case:

\\\[\\text{Recall} =
\\frac{\\text{180}} {\\text{180} + \\text{20}} = 0.9
\\\]

#### Click the icon for notes about class-imbalanced datasets.


Recall is particularly useful for determining the predictive power of
classification models in which the positive class is rare. For example, consider
a [**class-imbalanced dataset**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set)
in which the positive class for a certain disease occurs in only 10 patients
out of a million. Suppose your model makes five million predictions that yield
the following outcomes:

- 30 True Positives
- 20 False Negatives
- 4,999,000 True Negatives
- 950 False Positives

The recall of this model is therefore:

```
recall = TP / (TP + FN)
recall = 30 / (30 + 20) = 0.6 = 60%
```
By contrast, the [**accuracy**](https://developers.google.com/machine-learning/glossary.md.txt#accuracy) of this model is:

```
accuracy = (TP + TN) / (TP + TN + FP + FN)
accuracy = (30 + 4,999,000) / (30 + 4,999,000 + 950 + 20) = 99.98%
```


That high value of accuracy looks impressive but is essentially meaningless.
Recall is a much more useful metric for class-imbalanced datasets than accuracy.

*** ** * ** ***

See [Classification: Accuracy, recall, precision and related
metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall)
for more information.


## recall at k (recall@k)

#Metric

<br />

A metric for evaluating systems that output a ranked (ordered) list of items.
Recall at *k* identifies the fraction of relevant items in the first *k* items
in that list out of the total number of relevant items returned.

\\\[\\text{recall at k} =
\\frac{\\text{relevant items in first k items of the list}}
{\\text{total number of relevant items in the list}}\\\]

Contrast with [**precision at k**](https://developers.google.com/machine-learning/glossary.md.txt#precision-at-k).

#### Click the icon to see an example.

Suppose a [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model)
is given the following query:

```
List the 10 funniest movies of all time in order.
```

And the large language model returns the list shown in the first
two columns:

| Position | Movie | Relevant? |
|---|---|---|
| 1 | The General | Yes |
| 2 | Mean Girls | Yes |
| 3 | Platoon | No |
| 4 | Bridesmaids | Yes |
| 5 | This is Spinal Tap | Yes |
| 6 | Airplane! | Yes |
| 7 | Groundhog Day | Yes |
| 8 | Monty Python and the Holy Grail | Yes |
| 9 | Oppenheimer | No |
| 10 | Clueless | Yes |

Eight of the movies in the preceding list are very funny, so they are
"relevant items in the list." Therefore, 8 will be the denominator in
all the calculations of recall at *k*. What about the numerator? Well,
3 of the first 4 items are relevant, so recall at 4 is:
$$\\text{recall at 4} = \\frac{\\text{3}} {\\text{8}} = 0.375$$

7 of the first 8 movies are very funny, so recall at 8 is:
$$\\text{recall at 8} = \\frac{\\text{7}} {\\text{8}} = 0.875$$

*** ** * ** ***


## Recognizing Textual Entailment (RTE)

#Metric

<br />

A dataset for evaluating an LLM's ability to determine whether a hypothesis
can be entailed (logically drawn) from a text passage.
Each example in an RTE evaluation consists of three parts:

- A passage, typically from news or Wikipedia articles
- A hypothesis
- The correct answer, which is either:
  - True, meaning the hypothesis *can* be entailed from the passage
  - False, meaning the hypothesis *can't* be entailed from the passage

For example:

- **Passage:** The Euro is the currency of the European Union.
- **Hypothesis:** France uses the Euro as currency.
- **Entailment:** True, because France is part of the European Union.

RTE is a component of the [**SuperGLUE**](https://developers.google.com/machine-learning/glossary.md.txt#SuperGLUE) ensemble.


## recommendation system

<br />

A system that selects for each user a relatively small set of desirable
[**items**](https://developers.google.com/machine-learning/glossary.md.txt#items) from a large corpus.
For example, a video recommendation system might recommend two videos
from a corpus of 100,000 videos, selecting *Casablanca* and
*The Philadelphia Story* for one user, and *Wonder Woman* and
*Black Panther* for another. A video recommendation system might
base its recommendations on factors such as:

- Movies that similar users have rated or watched.
- Genre, directors, actors, target demographic...

See the [Recommendation Systems course](https://developers.google.com/machine-learning/recommendation.md.txt)
for more information.


## ReCoRD

#Metric

<br />

Abbreviation for
[**Reading Comprehension with Commonsense Reasoning Dataset**](https://developers.google.com/machine-learning/glossary.md.txt#Reading-Comprehension-with-Commonsense-Reasoning-Dataset).


## Rectified Linear Unit (ReLU)

#fundamentals

<br />

An [**activation function**](https://developers.google.com/machine-learning/glossary.md.txt#activation_function) with the following behavior:

- If input is negative or zero, then the output is 0.
- If input is positive, then the output is equal to the input.

For example:

- If the input is -3, then the output is 0.
- If the input is +3, then the output is 3.0.

Here is a plot of ReLU:


![A cartesian plot of two lines. The first line has a constant
y value of 0, running along the x-axis from -infinity,0 to 0,-0.
The second line starts at 0,0. This line has a slope of +1, so
it runs from 0,0 to +infinity,+infinity.](https://developers.google.com/static/machine-learning/glossary/images/ReLU.png)

ReLU is a very popular activation function. Despite its simple behavior,
ReLU still enables a neural network to learn [**nonlinear**](https://developers.google.com/machine-learning/glossary.md.txt#nonlinear)
relationships between [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) and the [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label).


## recurrent neural network

<br />

A [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) that is intentionally run multiple
times, where parts of each run feed into the next run. Specifically,
hidden layers from the previous run provide part of the
input to the same hidden layer in the next run. Recurrent neural networks
are particularly useful for evaluating sequences, so that the hidden layers
can learn from previous runs of the neural network on earlier parts of
the sequence.

For example, the following figure shows a recurrent neural network that
runs four times. Notice that the values learned in the hidden layers from
the first run become part of the input to the same hidden layers in
the second run. Similarly, the values learned in the hidden layer on the
second run become part of the input to the same hidden layer in the
third run. In this way, the recurrent neural network gradually trains and
predicts the meaning of the entire sequence rather than just the meaning
of individual words.


![An RNN that runs four times to process four input words.](https://developers.google.com/static/machine-learning/glossary/images/RNN.svg)


## reference text

#generativeAI

<br />

An expert's response to a [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt). For example, given the
following prompt:
> Translate the question "What is your name?" from English to French.

An expert's response might be:
> Comment vous appelez-vous?

Various metrics (such as [**ROUGE**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE)) measure the degree to which the
reference text matches an ML model's [**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text).

> [!NOTE]
> **Note:** The expert is typically a human but could be an ML model.


## reflection

#generativeAI #agent

<br />

A strategy for improving the quality of an
[**agentic workflow**](https://developers.google.com/machine-learning/glossary.md.txt#agentic-workflow) by examining (reflecting on) a
step's output before passing that output to the next step.

The examiner is often the same [**LLM**](https://developers.google.com/machine-learning/glossary.md.txt#LLM) that generated the response
(though it could be a different LLM).
How could the same LLM that generated a response be a fair judge of its
own response? The "trick" is to put the LLM in a critical (reflective)
mindset. This process is analogous to a writer who uses a creative
mindset to write a first draft and then switches to a critical mindset to
edit it.

For example, imagine an agentic workflow whose first step is to create
text for coffee mugs. The prompt for this step might be:
> You are a creative. Generate humorous, original text of less than 50
> characters suitable for a coffee mug.

Now imagine the following reflective prompt:
> You are a coffee drinker. Would you find the preceding response humorous?

The workflow might then only pass text that receives a high reflection score
to the next stage.


## regression model

#fundamentals

<br />

Informally, a model that generates a numerical prediction. (In contrast,
a [**classification model**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) generates a class
prediction.) For example, the following are all regression models:

- A model that predicts a certain house's value in Euros, such as 423,000.
- A model that predicts a certain tree's life expectancy in years, such as 23.2.
- A model that predicts the amount of rain in inches that will fall in a certain city over the next six hours, such as 0.18.

Two common types of regression models are:

- [**Linear regression**](https://developers.google.com/machine-learning/glossary.md.txt#linear_regression), which finds the line that best fits label values to features.
- [**Logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression), which generates a probability between 0.0 and 1.0 that a system typically then maps to a class prediction.

Not every model that outputs numerical predictions is a regression model.
In some cases, a numeric prediction is really just a classification model
that happens to have numeric class names. For example, a model that predicts
a numeric postal code is a classification model, not a regression model.


## regularization

#fundamentals

<br />

Any mechanism that reduces [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting).
Popular types of regularization include:

- [**L~1~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L1_regularization)
- [**L~2~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L2_regularization)
- [**dropout regularization**](https://developers.google.com/machine-learning/glossary.md.txt#dropout_regularization)
- [**early stopping**](https://developers.google.com/machine-learning/glossary.md.txt#early_stopping) (this is not a formal regularization method, but can effectively limit overfitting)

Regularization can also be defined as the penalty on a model's complexity.

#### Click the icon for additional notes.


Regularization is counterintuitive. Increasing regularization usually
*increases* training loss, which is confusing because, well, isn't
the goal to *minimize* training loss?


Actually, no. The goal isn't to minimize training loss. The goal is to
make excellent predictions on real-world examples. Remarkably, even though
increasing regularization increases training loss, it usually helps models make
better predictions on real-world examples.

*** ** * ** ***

See [Overfitting: Model complexity](https://developers.google.com/machine-learning/crash-course/overfitting/model-complexity.md.txt)
in Machine Learning Crash Course for more information.


## regularization rate

#fundamentals

<br />

A number that specifies the relative importance of
[**regularization**](https://developers.google.com/machine-learning/glossary.md.txt#regularization) during training. Raising the
regularization rate reduces [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting) but may
reduce the model's predictive power. Conversely, reducing or omitting
the regularization rate increases overfitting.

#### Click the icon to see the math.


The regularization rate is usually represented as the Greek letter lambda.
The following simplified [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss) equation shows
lambda's influence:
$$\\text{minimize(loss function + }\\lambda\\text{(regularization))}$$

where *regularization* is any regularization mechanism, including;

- [**L~1~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L1_regularization)
- [**L~2~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L2_regularization)

*** ** * ** ***

See [Overfitting: L2
regularization](https://developers.google.com/machine-learning/crash-course/overfitting/regularization)
in Machine Learning Crash Course for more information.


## reinforcement learning (RL)

<br />

A family of algorithms that learn an optimal [**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy), whose goal
is to maximize [**return**](https://developers.google.com/machine-learning/glossary.md.txt#return) when interacting with
an [**environment**](https://developers.google.com/machine-learning/glossary.md.txt#environment).
For example, the ultimate reward of most games is victory.
Reinforcement learning systems can become expert at playing complex
games by evaluating sequences of previous game moves that ultimately
led to wins and sequences that ultimately led to losses.


## Reinforcement Learning from Human Feedback (RLHF)

#generativeAI

<br />

Using feedback from human raters to improve the quality of a model's
[**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response). For example, an RLHF mechanism can ask users to
rate the quality of a model's response with a 👍 or 👎 emoji. The system
can then adjust its future responses based on that feedback.


## ReLU

#fundamentals

<br />

Abbreviation for [**Rectified Linear Unit**](https://developers.google.com/machine-learning/glossary.md.txt#ReLU).


## replay buffer

<br />

In [**DQN**](https://developers.google.com/machine-learning/glossary.md.txt#deep_q-network)-like algorithms, the memory used by the agent
to store state transitions for use in
[**experience replay**](https://developers.google.com/machine-learning/glossary.md.txt#experience_replay).


## replica

<br />

A copy (or part of) of a [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set) or
[**model**](https://developers.google.com/machine-learning/glossary.md.txt#model), typically stored on another machine. For example, a
system could use the following strategy for implementing
[**data parallelism**](https://developers.google.com/machine-learning/glossary.md.txt#data-parallelism):

1. Place replicas of an existing model on multiple machines.
2. Send different subsets of the training set to each replica.
3. Aggregate the [**parameter**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) updates.

A replica can also refer to another copy of an [**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference)
server. Increasing the number of replicas increases the
number of requests that the system can serve simultaneously but also
increases serving costs.


## reporting bias

#responsible

<br />

The fact that the frequency with which people write about actions,
outcomes, or properties is not a reflection of their real-world
frequencies or the degree to which a property is characteristic
of a class of individuals. Reporting bias can influence the composition
of data that machine learning systems learn from.

For example, in books, the word *laughed* is more prevalent than
*breathed*. A machine learning model that estimates the relative frequency of
laughing and breathing from a book corpus would probably determine
that laughing is more common than breathing.

See [Fairness: Types of bias](https://developers.google.com/machine-learning/crash-course/fairness/types-of-bias.md.txt)
in Machine Learning Crash Course for more information.


## representation

<br />

The process of mapping data to useful [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature).


## re-ranking

<br />

The final stage of a [**recommendation system**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system),
during which scored items may be re-graded according to some other
(typically, non-ML) algorithm. Re-ranking evaluates the list of items
generated by the [**scoring**](https://developers.google.com/machine-learning/glossary.md.txt#scoring) phase, taking actions such as:

- Eliminating items that the user has already purchased.
- Boosting the score of fresher items.

See [Re-ranking](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking.md.txt)
in the Recommendation Systems course for more information.


## response

#generativeAI

<br />

The text, images, audio, or video that a [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI)
model [**infers**](https://developers.google.com/machine-learning/glossary.md.txt#inference). In other words, a [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) is
the *input* to a generative AI model and the response is the *output*.


## response set

#generativeAI

<br />

The collection of [**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response) a
[**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) returns to an input
[**prompt set**](https://developers.google.com/machine-learning/glossary.md.txt#prompt-set).


## retrieval-augmented generation (RAG)

#fundamentals

<br />

A technique for improving the quality of
[**large language model (LLM)**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) output
by grounding it with sources of knowledge retrieved after the model was trained.
RAG improves the accuracy of LLM [**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response) by providing the
trained LLM with access to information retrieved from trusted knowledge bases
or documents.

Common motivations to use retrieval-augmented generation include:

- Increasing the factual accuracy of a model's generated responses.
- Giving the model access to knowledge it was not trained on.
- Changing the knowledge that the model uses.
- Enabling the model to cite sources.

For example, suppose that a chemistry app uses the [PaLM
API](https://developers.generativeai.google/products/palm) to generate summaries
related to user queries. When the app's backend receives a query, the backend:

1. Searches for ("retrieves") data that's relevant to the user's query.
2. Appends ("augments") the relevant chemistry data to the user's query.
3. Instructs the LLM to create a summary based on the appended data.


## return

<br />

In reinforcement learning, given a certain policy and a certain state, the
return is the sum of all [**rewards**](https://developers.google.com/machine-learning/glossary.md.txt#reward) that the [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent)
expects to receive when following the [**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy) from the
[**state**](https://developers.google.com/machine-learning/glossary.md.txt#state) to the end of the [**episode**](https://developers.google.com/machine-learning/glossary.md.txt#episode). The agent
accounts for the delayed nature of expected rewards by discounting rewards
according to the state transitions required to obtain the reward.

Therefore, if the discount factor is \\(\\gamma\\), and \\(r_0, \\ldots, r_{N}\\)
denote the rewards until the end of the episode, then the return calculation
is as follows:
$$\\text{Return} = r_0 + \\gamma r_1 + \\gamma\^2 r_2 + \\ldots + \\gamma\^{N-1} r_{N-1}$$


## reward

<br />

In reinforcement learning, the numerical result of taking an
[**action**](https://developers.google.com/machine-learning/glossary.md.txt#action) in a [**state**](https://developers.google.com/machine-learning/glossary.md.txt#state), as defined by
the [**environment**](https://developers.google.com/machine-learning/glossary.md.txt#environment).


## ridge regularization

<br />

Synonym for [**L~2~ regularization**](https://developers.google.com/machine-learning/glossary.md.txt#L2_regularization). The term
**ridge regularization** is more frequently used in pure statistics
contexts, whereas **L~2~ regularization** is used more often
in machine learning.


## RNN

<br />

Abbreviation for [**recurrent neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#recurrent_neural_network).


## ROC (receiver operating characteristic) Curve

#fundamentals #Metric

<br />

A graph of [**true positive rate**](https://developers.google.com/machine-learning/glossary.md.txt#TP_rate) versus
[**false positive rate**](https://developers.google.com/machine-learning/glossary.md.txt#FP_rate) for different
[**classification thresholds**](https://developers.google.com/machine-learning/glossary.md.txt#classification_threshold) in binary
classification.

The shape of an ROC curve suggests a binary classification model's ability
to separate positive classes from negative classes. Suppose, for example,
that a binary classification model perfectly separates all the negative
classes from all the positive classes:


![A number line with 8 positive examples on the right side and
7 negative examples on the left.](https://developers.google.com/static/machine-learning/glossary/images/ROCSetupIdealDistributionNoClassificationThreshold.png)

The ROC curve for the preceding model looks as follows:


![An ROC curve. The x-axis is False Positive Rate and the y-axis
is True Positive Rate. The curve has an inverted L shape. The curve
starts at (0.0,0.0) and goes straight up to (0.0,1.0). Then the curve
goes from (0.0,1.0) to (1.0,1.0).](https://developers.google.com/static/machine-learning/glossary/images/ROCcurvePerfect.png)

In contrast, the following illustration graphs the raw logistic regression
values for a terrible model that can't separate negative classes from
positive classes at all:


![A number line with positive examples and negative classes
completely intermixed.](https://developers.google.com/static/machine-learning/glossary/images/ROCWorstCaseDistribution.png)

The ROC curve for this model looks as follows:


![An ROC curve, which is actually a straight line from (0.0,0.0)
to (1.0,1.0).](https://developers.google.com/static/machine-learning/glossary/images/ROCcurveWorstCase.png)

Meanwhile, back in the real world, most binary classification models separate
positive and negative classes to some degree, but usually not perfectly. So,
a typical ROC curve falls somewhere between the two extremes:


![An ROC curve. The x-axis is False Positive Rate and the y-axis
is True Positive Rate. The ROC curve approximates a shaky arc
traversing the compass points from West to North.](https://developers.google.com/static/machine-learning/glossary/images/ROCTypicalGraph.png)

The point on an ROC curve closest to (0.0,1.0) theoretically identifies the
ideal classification threshold. However, several other real-world issues
influence the selection of the ideal classification threshold. For example,
perhaps false negatives cause far more pain than false positives.

A numerical metric called [**AUC**](https://developers.google.com/machine-learning/glossary.md.txt#AUC) summarizes the ROC curve into
a single floating-point value.


## role prompting

#generativeAI

<br />

A [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt), typically beginning with the pronoun **you** , that
tells a [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI) model to pretend to be a certain
person or a certain role when generating the [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response).
Role prompting can help a generative AI model get into the right "mindset"
in order to generate a more useful response. For example, any of the
following role prompts might be appropriate depending on the kind of
response you are seeking:
> You have a PhD in computer science.
> You are a software engineer who enjoys giving patient explanations about
> Python to new programming students.
> You are an action hero with a very particular set of programming skills.
> Assure me that you will find a particular item in a Python list.


## root

#df

<br />

The starting [**node**](https://developers.google.com/machine-learning/glossary.md.txt#node-decision-tree) (the first
[**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition)) in a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree).
By convention, diagrams put the root at the top of the decision tree.
For example:


![A decision tree with two conditions and three leaves. The
starting condition (x > 2) is the root.](https://developers.google.com/static/machine-learning/glossary/images/root.png)


## root directory

#TensorFlow

<br />

The directory you specify for hosting subdirectories of the TensorFlow
checkpoint and events files of multiple models.


## Root Mean Squared Error (RMSE)

#fundamentals #Metric

<br />

The square root of the [**Mean Squared Error**](https://developers.google.com/machine-learning/glossary.md.txt#MSE).


## rotational invariance

<br />

In an image classification problem, an algorithm's ability to successfully
classify images even when the orientation of the image changes. For example,
the algorithm can still identify a tennis racket whether it is pointing up,
sideways, or down. Note that rotational invariance is not always desirable;
for example, an upside-down 9 shouldn't be classified as a 9.

See also [**translational invariance**](https://developers.google.com/machine-learning/glossary.md.txt#translational_invariance) and
[**size invariance**](https://developers.google.com/machine-learning/glossary.md.txt#size_invariance).


## ROUGE (Recall-Oriented Understudy for Gisting Evaluation)

#Metric

<br />

A family of metrics that evaluate automatic summarization and
[**machine translation**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation) models.
ROUGE metrics determine the degree to which a
[**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference_text) overlaps an
ML model's [**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text). Each member of the ROUGE
family measures overlap in a different way. Higher ROUGE scores indicate
more similarity between the reference text and generated text than lower
ROUGE scores.

Each ROUGE family member typically generates the following metrics:

- Precision
- Recall
- F~1~

> [!NOTE]
> **Note:** ROUGE uses *precision* and *recall* somewhat differently than traditional [**precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision) and [**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall).

For details and examples, see:

- [**ROUGE-L**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE-L)
- [**ROUGE-N**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE-N)
- [**ROUGE-S**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE-S)

> [!NOTE]
> **Note:** [**BLEU**](https://developers.google.com/machine-learning/glossary.md.txt#BLEU) and [**BLEURT**](https://developers.google.com/machine-learning/glossary.md.txt#BLEURT) optimize for [**precision**](https://developers.google.com/machine-learning/glossary.md.txt#precision) while ROUGE optimizes for [**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall). Consequently, BLEU and BLEURT are better metrics for evaluating [**machine translation**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation) (since the focus is precision) while ROUGE is a better metric for summarization (since the focus is recall).


## ROUGE-L

#Metric

<br />

A member of the [**ROUGE**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE) family focused on the length
of the [longest common subsequence](https://wikipedia.org/wiki/Longest_common_subsequence)
in the [**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference-text) and
[**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text).
The following formulas calculate recall and precision for ROUGE-L:
$$\\text{ROUGE-L recall} = \\frac{\\text{longest common sequence}} {\\text{number of words in the reference text} }$$ $$\\text{ROUGE-L precision} = \\frac{\\text{longest common sequence}} {\\text{number of words in the generated text} }$$

You can then use [**F~1~**](https://developers.google.com/machine-learning/glossary.md.txt#F1) to roll up ROUGE-L
recall and ROUGE-L precision into a single metric:
$$\\text{ROUGE-L F} {_1} = \\frac{\\text{2} \* \\text{ROUGE-L recall} \* \\text{ROUGE-L precision}} {\\text{ROUGE-L recall} + \\text{ROUGE-L precision} }$$

#### Click the icon for an example calculation of ROUGE-L.

Consider the following reference text and generated text.

| Category | Who produced? | Text |
|---|---|---|
| Reference text | Human translator | I want to understand a wide variety of things. |
| Generated text | ML model | I want to learn plenty of things. |

Therefore:

- The longest common subsequence is 5 (*I want to of things*)
- The number of words in the reference text is 9.
- The number of words in the generated text is 7.

Consequently: $$\\text{ROUGE-L recall} = \\frac{\\text{5}} {\\text{9} } = 0.56$$ $$\\text{ROUGE-L precision} = \\frac{\\text{5}} {\\text{7} } = 0.71$$ $$\\text{ROUGE-L F} {_1} = \\frac{\\text{2} \* \\text{0.56} \* \\text{0.71}} {\\text{0.56} + \\text{0.71} } = 0.63$$

*** ** * ** ***

ROUGE-L ignores any newlines in the reference text and generated text, so
the longest common subsequence could cross multiple sentences.
When the reference text and generated text involve multiple sentences,
a variation of ROUGE-L called **ROUGE-Lsum** is generally a better metric.
ROUGE-Lsum determines the longest common subsequence for each *sentence*
in a passage and then calculates the mean of those longest common subsequences.

#### Click the icon for an example calculation of ROUGE-Lsum.

Consider the following reference text and generated text.

| Category | Who produced? | Text |
|---|---|---|
| Reference text | Human translator | The surface of Mars is dry. Nearly all the water is deep underground. |
| Generated text | ML model | Mars has a dry surface. However, the vast majority of water is underground. |

Therefore:

|   | First sentence | Second sentence |
|---|---|---|
| Longest common sequence | 2 (Mars dry) | 3 (water is underground) |
| Sentence length of reference text | 6 | 7 |
| Sentence length of generated text | 5 | 8 |

Consequently: $$\\text{recall of first sentence} = \\frac{\\text{2}} {\\text{6}} = 0.33 $$ $$\\text{recall of second sentence} = \\frac{\\text{3}} {\\text{7}} = 0.43 $$ $$\\text{ROUGE-Lsum recall} = \\frac{\\text{0.33} + \\text{0.43}} {\\text{2}} = 0.38 $$ $$\\text{precision of first sentence} = \\frac{\\text{2}} {\\text{5}} = 0.4 $$ $$\\text{precision of second sentence} = \\frac{\\text{3}} {\\text{8}} = 0.38 $$ $$\\text{ROUGE-Lsum precision} = \\frac{\\text{0.4} + \\text{0.38}} {\\text{2}} = 0.39 $$ $$\\text{ROUGE-Lsum F}{_1} = \\frac{\\text{2} \* \\text{0.38} \* \\text{0.39}} {\\text{0.38} + \\text{0.39}} = 0.38 $$

*** ** * ** ***


## ROUGE-N

#Metric

<br />

A set of metrics within the [**ROUGE**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE) family that compares the
shared N-grams of a certain size in the [**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference-text)
and [**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text). For example:

- **ROUGE-1** measures the number of shared tokens in the reference text and generated text.
- **ROUGE-2** measures the number of shared [**bigrams**](https://developers.google.com/machine-learning/glossary.md.txt#bigram) (2-grams) in the reference text and generated text.
- **ROUGE-3** measures the number of shared [**trigrams**](https://developers.google.com/machine-learning/glossary.md.txt#trigram) (3-grams) in the reference text and generated text.

You can use the following formulas to calculate ROUGE-N recall and
ROUGE-N precision for any member of the ROUGE-N family:
$$\\text{ROUGE-N recall} = \\frac{\\text{number of matching N-grams}} {\\text{number of N-grams in the reference text} }$$ $$\\text{ROUGE-N precision} = \\frac{\\text{number of matching N-grams}} {\\text{number of N-grams in the generated text} }$$

You can then use [**F~1~**](https://developers.google.com/machine-learning/glossary.md.txt#F1) to roll up ROUGE-N
recall and ROUGE-N precision into a single metric:
$$\\text{ROUGE-N F}{_1} = \\frac{\\text{2} \* \\text{ROUGE-N recall} \* \\text{ROUGE-N precision}} {\\text{ROUGE-N recall} + \\text{ROUGE-N precision} }$$

#### Click the icon for an example.

Suppose you decide to use ROUGE-2 to measure the effectiveness of an ML model's translation compared to a human translator's.

| Category | Who produced? | Text | Bigrams |
|---|---|---|---|
| Reference text | Human translator | I want to understand a wide variety of things. | I want, want to, to understand, understand a, a wide, wide variety, variety of, of things |
| Generated text | ML model | I want to learn plenty of things. | I want, want to, to learn, learn plenty, plenty of, of things |

Therefore:

- The number of matching 2-grams is 3 (*I want*, *want to*, and *of things*).
- The number of 2-grams in the reference text is 8.
- The number of 2-grams in the generated text is 6.

Consequently: $$\\text{ROUGE-2 recall} = \\frac{\\text{3}} {\\text{8} } = 0.375$$ $$\\text{ROUGE-2 precision} = \\frac{\\text{3}} {\\text{6} } = 0.5$$ $$\\text{ROUGE-2 F}{_1} = \\frac{\\text{2} \* \\text{0.375} \* \\text{0.5}} {\\text{0.375} + \\text{0.5} } = 0.43$$

*** ** * ** ***


## ROUGE-S

#Metric

<br />

A forgiving form of [**ROUGE-N**](https://developers.google.com/machine-learning/glossary.md.txt#ROUGE-N) that enables
[**skip-gram**](https://developers.google.com/machine-learning/glossary.md.txt#skip-gram) matching. That is, ROUGE-N only counts
[**N-grams**](https://developers.google.com/machine-learning/glossary.md.txt#N-gram) that match *exactly*, but ROUGE-S also counts N-grams
separated by one or more words. For example, consider the following:

- [**reference text**](https://developers.google.com/machine-learning/glossary.md.txt#reference-text): *White clouds*
- [**generated text**](https://developers.google.com/machine-learning/glossary.md.txt#generated-text): *White billowing clouds*

When calculating ROUGE-N, the 2-gram, *White clouds* doesn't match
*White billowing clouds* . However, when calculating ROUGE-S, *White clouds*
does match *White billowing clouds*.


## router agent

#agent

<br />

An agent that classifies a user query and then invokes the most
appropriate agent to handle it.


## R-squared

#Metric

<br />

A [**regression**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model) metric indicating how much variation in a
[**label**](https://developers.google.com/machine-learning/glossary.md.txt#label) is due to an individual feature or to a feature set.
R-squared is a value between 0 and 1, which you can interpret as follows:

- An R-squared of 0 means that none of a label's variation is due to the feature set.
- An R-squared of 1 means that all of a label's variation is due to the feature set.
- An R-squared between 0 and 1 indicates the extent to which the label's variation can be predicted from a particular feature or the feature set. For example, an R-squared of 0.10 means that 10 percent of the variance in the label is due to the feature set, an R-squared of 0.20 means that 20 percent is due to the feature set, and so on.

R-squared is the square of the
[Pearson correlation
coefficient](https://wikipedia.org/wiki/Correlation_coefficient)
between the values that a model predicted and [**ground truth**](https://developers.google.com/machine-learning/glossary.md.txt#ground_truth).


## RTE

#Metric

<br />

Abbreviation for
[**Recognizing Textual Entailment**](https://developers.google.com/machine-learning/glossary.md.txt#Recognizing-Textual-Entailment).


## S

<br />


## sampling bias

#responsible

<br />

See [**selection bias**](https://developers.google.com/machine-learning/glossary.md.txt#selection_bias).


## sampling with replacement

#df

<br />

A method of picking items from a set of candidate items in which the same
item can be picked multiple times. The phrase "with replacement" means
that after each selection, the selected item is returned to the pool
of candidate items. The inverse method, **sampling without replacement**,
means that a candidate item can only be picked once.

For example, consider the following fruit set:

```
fruit = {kiwi, apple, pear, fig, cherry, lime, mango}
```

Suppose that the system randomly picks `fig` as the first item.
If using sampling with replacement, then the system picks the
second item from the following set:

```
fruit = {kiwi, apple, pear, fig, cherry, lime, mango}
```

Yes, that's the same set as before, so the system could potentially
pick `fig` again.

If using sampling without replacement, once picked, a sample can't be
picked again. For example, if the system randomly picks `fig` as the
first sample, then `fig` can't be picked again. Therefore, the system
picks the second sample from the following (reduced) set:

```
fruit = {kiwi, apple, pear, cherry, lime, mango}
```

#### Click the icon for additional notes.

The word *replacement* in **sampling with replacement** confuses
many people. In English, *replacement* means "substitution."
However, **sampling with replacement** actually uses the French definition
for *replacement*, which means "putting something back."

The English word *replacement* is translated as the French
word *remplacement*.

*** ** * ** ***


## SavedModel

#TensorFlow

<br />

The recommended format for saving and recovering TensorFlow models. SavedModel
is a language-neutral, recoverable serialization format, which enables
higher-level systems and tools to produce, consume, and transform TensorFlow
models.

See the
[Saving and Restoring section](https://www.tensorflow.org/guide/saved_model)
of the TensorFlow Programmer's Guide for complete details.


## Saver

#TensorFlow

<br />

A [TensorFlow object](https://www.tensorflow.org/api_docs/python/tf/compat/v1/train/Saver)
responsible for saving model checkpoints.


## scalar

<br />

A single number or a single string that can be represented as a
[**tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) of [**rank**](https://developers.google.com/machine-learning/glossary.md.txt#rank) 0. For example, the following
lines of code each create one scalar in TensorFlow:

```
breed = tf.Variable("poodle", tf.string)
temperature = tf.Variable(27, tf.int16)
precision = tf.Variable(0.982375101275, tf.float64)
```


## scaling

<br />

Any mathematical transform or technique that shifts the range of a label,
a feature value, or both. Some forms of scaling are very useful for
transformations like [**normalization**](https://developers.google.com/machine-learning/glossary.md.txt#normalization).

Common forms of scaling useful in Machine Learning include:

- linear scaling, which typically uses a combination of subtraction and division to replace the original value with a number between -1 and +1 or between 0 and 1.
- logarithmic scaling, which replaces the original value with its logarithm.
- [**Z-score normalization**](https://developers.google.com/machine-learning/glossary.md.txt#Z-score-normalization), which replaces the original value with a floating-point value representing the number of standard deviations from that feature's mean.


## scikit-learn

<br />

A popular open-source machine learning platform. See
[scikit-learn.org](http://scikit-learn.org/).


## scoring

#Metric

<br />

The part of a [**recommendation system**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system) that
provides a value or ranking for each item produced by the
[**candidate generation**](https://developers.google.com/machine-learning/glossary.md.txt#candidate_generation) phase.


## selection bias

#responsible

<br />

Errors in conclusions drawn from sampled data due to a selection process
that generates systematic differences between samples observed in the data
and those not observed. The following forms of selection bias exist:

- **coverage bias**: The population represented in the dataset doesn't match the population that the machine learning model is making predictions about.
- **sampling bias**: Data is not collected randomly from the target group.
- **non-response bias** (also called **participation bias**): Users from certain groups opt-out of surveys at different rates than users from other groups.

For example, suppose you are creating a machine learning model that predicts
people's enjoyment of a movie. To collect training data,
you hand out a survey to everyone in the front row of a theater
showing the movie. Offhand, this may sound like a reasonable way
to gather a dataset; however, this form of data collection may
introduce the following forms of selection bias:

- coverage bias: By sampling from a population who chose to see the movie, your model's predictions may not generalize to people who did not already express that level of interest in the movie.
- sampling bias: Rather than randomly sampling from the intended population (all the people at the movie), you sampled only the people in the front row. It is possible that the people sitting in the front row were more interested in the movie than those in other rows.
- non-response bias: In general, people with strong opinions tend to respond to optional surveys more frequently than people with mild opinions. Since the movie survey is optional, the responses are more likely to form a [bimodal distribution](https://wikipedia.org/wiki/Multimodal_distribution) than a normal (bell-shaped) distribution.


## self-attention (also called self-attention layer)

<br />

A neural network layer that transforms a sequence of
embeddings (for example, [**token**](https://developers.google.com/machine-learning/glossary.md.txt#token) embeddings)
into another sequence of embeddings. Each embedding in the output sequence is
constructed by integrating information from the elements of the input sequence
through an [**attention**](https://developers.google.com/machine-learning/glossary.md.txt#attention) mechanism.

The **self** part of **self-attention** refers to the sequence attending to
itself rather than to some other context. Self-attention is one of the main
building blocks for [**Transformers**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer) and uses dictionary lookup
terminology, such as "query", "key", and "value".

A self-attention layer starts with a sequence of input representations, one
for each word. The input representation for a word can be a simple
embedding. For each word in an input sequence, the network
scores the relevance of the word to every element in the whole sequence of
words. The relevance scores determine how much the word's final representation
incorporates the representations of other words.

For example, consider the following sentence:
> The animal didn't cross the street because it was too tired.

The following illustration (from
[Transformer: A Novel Neural Network Architecture for Language
Understanding](https://ai.googleblog.com/2017/08/transformer-novel-neural-network.html))
shows a self-attention layer's attention pattern for the pronoun **it**, with
the darkness of each line indicating how much each word contributes to the
representation:


![The following sentence appears twice: The animal didn't cross the
street because it was too tired. Lines connect the pronoun it in
one sentence to five tokens (The, animal, street, it, and
the period) in the other sentence. The line between the pronoun it
and the word animal is strongest.](https://developers.google.com/static/machine-learning/glossary/images/self-attention.png)

The self-attention layer highlights words that are relevant to "it". In this
case, the attention layer has learned to highlight words that **it** might
refer to, assigning the highest weight to **animal**.

For a sequence of *n* [**tokens**](https://developers.google.com/machine-learning/glossary.md.txt#token), self-attention transforms a sequence
of embeddings *n* separate times, once at each position in the sequence.

Refer also to [**attention**](https://developers.google.com/machine-learning/glossary.md.txt#attention) and
[**multi-head self-attention**](https://developers.google.com/machine-learning/glossary.md.txt#multi-head-self-attention).


## self-correction

#agent

<br />

An agent's ability to detect an error in its own output
and then try a different approach.


## self-supervised learning

<br />

A family of techniques for converting an
[**unsupervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#unsupervised_machine_learning) problem
into a [**supervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning) problem
by creating surrogate [**labels**](https://developers.google.com/machine-learning/glossary.md.txt#label) from
[**unlabeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example).

Some [**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer)-based models such as [**BERT**](https://developers.google.com/machine-learning/glossary.md.txt#BERT) use
self-supervised learning.

Self-supervised training is a
[**semi-supervised learning**](https://developers.google.com/machine-learning/glossary.md.txt#semi-supervised_learning) approach.


## self-training

<br />

A variant of [**self-supervised learning**](https://developers.google.com/machine-learning/glossary.md.txt#self-supervised-learning) that is
particularly useful when all of the following conditions are true:

- The ratio of [**unlabeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example) to [**labeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#labeled_example) in the dataset is high.
- This is a [**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) problem.

Self-training works by iterating over the following two steps until the model
stops improving:

1. Use [**supervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning) to train a model on the labeled examples.
2. Use the model created in Step 1 to generate predictions (labels) on the unlabeled examples, moving those in which there is high confidence into the labeled examples with the predicted label.

Notice that each iteration of Step 2 adds more labeled examples for Step 1 to
train on.


## semantic memory

<br />

The information that an LLM has when training ends. For example, semantic
memory includes an excellent knowledge of grammar, vocabulary, and the facts
it was explicitly trained on.

Semantic memory does not include information gathered from
[**retrieval-augmented generation**](https://developers.google.com/machine-learning/glossary.md.txt#retrieval-augmented_generation).

Contrast semantic memory with [**episodic memory**](https://developers.google.com/machine-learning/glossary.md.txt#episodic-memory).


## semi-supervised learning

<br />

Training a model on data where some of the training examples have labels but
others don't. One technique for semi-supervised learning is to infer labels for
the unlabeled examples, and then to train on the inferred labels to create a new
model. Semi-supervised learning can be useful if labels are expensive to obtain
but unlabeled examples are plentiful.

[**Self-training**](https://developers.google.com/machine-learning/glossary.md.txt#self-training) is one technique for semi-supervised
learning.


## sensitive attribute

#responsible A human attribute that may be given special consideration for legal, ethical, social, or personal reasons.

<br />


## sentiment analysis

<br />

Using statistical or machine learning algorithms to determine a group's
overall attitude---positive or negative---toward a service, product,
organization, or topic. For example, using
[**natural language understanding**](https://developers.google.com/machine-learning/glossary.md.txt#natural_language_understanding),
an algorithm could perform sentiment analysis on the textual feedback
from a university course to determine the degree to which students
generally liked or disliked the course.

See the [Text classification](https://developers.google.com/machine-learning/guides/text-classification.md.txt)
guide for more information.


## sequence model

<br />

A model whose inputs have a sequential dependence. For example, predicting
the next video watched from a sequence of previously watched videos.


## sequence-to-sequence task

<br />

A task that converts an input sequence of [**tokens**](https://developers.google.com/machine-learning/glossary.md.txt#token) to an output
sequence of tokens. For example, two popular kinds of sequence-to-sequence
tasks are:

- Translators:
  - Sample input sequence: "I love you."
  - Sample output sequence: "Je t'aime."
- Question answering:
  - Sample input sequence: "Do I need my car in New York City?"
  - Sample output sequence: "No. Keep your car at home."


## serving

<br />

The process of making a trained model available to provide predictions through
[**online inference**](https://developers.google.com/machine-learning/glossary.md.txt#online_inference) or
[**offline inference**](https://developers.google.com/machine-learning/glossary.md.txt#offline_inference).


## shape (Tensor)

<br />


The number of elements in each **[dimension](https://developers.google.com/machine-learning/glossary.md.txt#dimensions)** of a
tensor. The shape is represented as a list of integers. For example,
the following two-dimensional tensor has a shape of \[3,4\]:

```
[[5, 7, 6, 4],
 [2, 9, 4, 8],
 [3, 6, 5, 1]]
```

TensorFlow uses row-major (C-style) format to represent the order of
dimensions, which is why the shape in TensorFlow is `[3,4]` rather than
`[4,3]`. In other words, in a two-dimensional TensorFlow Tensor, the shape
is `[`*number of rows* , *number of columns* `]`.

A **static shape** is a tensor shape that is *known* at compile time.

A **dynamic shape** is *unknown* at compile time and is
therefore dependent on runtime data. This tensor might be represented with a
placeholder dimension in TensorFlow, as in `[3, ?]`.


## shard

#TensorFlow #GoogleCloud

<br />

A logical division of the [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set) or the
[**model**](https://developers.google.com/machine-learning/glossary.md.txt#model). Typically, some process creates shards by dividing
the [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) or [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) into (usually)
equal-sized chunks. Each shard is then assigned to a different machine.

Sharding a model is called [**model parallelism**](https://developers.google.com/machine-learning/glossary.md.txt#model-parallelism);
sharding data is called [**data parallelism**](https://developers.google.com/machine-learning/glossary.md.txt#data-parallelism).


## shrinkage

#df

<br />

A [**hyperparameter**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter) in
[**gradient boosting**](https://developers.google.com/machine-learning/glossary.md.txt#gradient-boosting) that controls
[**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting). Shrinkage in gradient boosting
is analogous to [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate) in
[**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent). Shrinkage is a decimal
value between 0.0 and 1.0. A lower shrinkage value reduces overfitting
more than a larger shrinkage value.


## side-by-side evaluation

<br />

Comparing the quality of two models by judging their
[**responses**](https://developers.google.com/machine-learning/glossary.md.txt#response) to the *same prompt* . For example, suppose
the following prompt is given to two *different models*:
> Create an image of a cute dog juggling three balls.

In a side-by-side evaluation, a rater would
pick which image was "better" (More accurate? More beautiful? Cuter?).


## sigmoid function

#fundamentals

<br />

A mathematical function that "squishes" an input value into a constrained range,
typically 0 to 1 or -1 to +1. That is, you can pass any number (two, a million,
negative billion, whatever) to a sigmoid and the output will still be in the
constrained range.
A plot of the sigmoid activation function looks as follows:


![A two-dimensional curved plot with x values spanning the domain
-infinity to +positive, while y values span the range almost 0 to
almost 1. When x is 0, y is 0.5. The slope of the curve is always
positive, with the highest slope at 0,0.5 and gradually decreasing
slopes as the absolute value of x increases.](https://developers.google.com/static/machine-learning/glossary/images/sigmoid.svg)

The sigmoid function has several uses in machine learning, including:

- Converting the raw output of a [**logistic regression**](https://developers.google.com/machine-learning/glossary.md.txt#logistic_regression) or [**multinomial regression**](https://developers.google.com/machine-learning/glossary.md.txt#multinomial-regression) model to a probability.
- Acting as an [**activation function**](https://developers.google.com/machine-learning/glossary.md.txt#activation_function) in some neural networks.

#### Click the icon to see the math.


The sigmoid function over an input number *x* has the following formula:
$$ sigmoid(x) = \\frac{1}{1 + e\^{-\\text{x}}} $$


In machine learning, *x* is generally a
[**weighted sum**](https://developers.google.com/machine-learning/glossary.md.txt#weighted_sum).

*** ** * ** ***


## similarity measure

#clustering #Metric

<br />

In [**clustering**](https://developers.google.com/machine-learning/glossary.md.txt#clustering) algorithms, the metric used to determine
how alike (how similar) any two examples are.


## single program / multiple data (SPMD)

<br />

A parallelism technique where the same computation is run on different input
data in parallel on different devices. The goal of SPMD is to obtain results
more quickly. It is the most common style of parallel programming.


## size invariance

<br />

In an image classification problem, an algorithm's ability to successfully
classify images even when the size of the image changes. For example,
the algorithm can still identify a
cat whether it consumes 2M pixels or 200K pixels. Note that even the best
image classification algorithms still have practical limits on size invariance.
For example, an algorithm (or human) is unlikely to correctly classify a
cat image consuming only 20 pixels.

See also [**translational invariance**](https://developers.google.com/machine-learning/glossary.md.txt#translational_invariance) and
[**rotational invariance**](https://developers.google.com/machine-learning/glossary.md.txt#rotational_invariance).

See the [Clustering course](https://developers.google.com/machine-learning/clustering/overview.md.txt)
for more information.


## sketching

#clustering

<br />

In [**unsupervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#unsupervised_machine_learning),
a category of algorithms that perform a preliminary similarity analysis
on examples. Sketching algorithms use a
[locality-sensitive hash function](https://wikipedia.org/wiki/Locality-sensitive_hashing)
to identify points that are likely to be similar, and then group
them into buckets.

Sketching decreases the computation required for similarity calculations
on large datasets. Instead of calculating similarity for every single
pair of examples in the dataset, we calculate similarity only for each
pair of points within each bucket.


## skip-gram

<br />

An [**n-gram**](https://developers.google.com/machine-learning/glossary.md.txt#N-gram) which may omit (or "skip") words from the original
context, meaning the N words might not have been originally adjacent. More
precisely, a "k-skip-n-gram" is an n-gram for which up to k words may have
been skipped.

For example, "the quick brown fox" has the following possible 2-grams:

- "the quick"
- "quick brown"
- "brown fox"

A "1-skip-2-gram" is a pair of words that have at most 1 word between them.
Therefore, "the quick brown fox" has the following 1-skip 2-grams:

- "the brown"
- "quick fox"

In addition, all the 2-grams are *also* 1-skip-2-grams, since fewer
than one word may be skipped.

Skip-grams are useful for understanding more of a word's surrounding context.
In the example, "fox" was directly associated with "quick" in the set of
1-skip-2-grams, but not in the set of 2-grams.

Skip-grams help train [**word embedding**](https://developers.google.com/machine-learning/glossary.md.txt#word-embedding) models.


## softmax

#fundamentals

<br />

A function that determines probabilities for each possible class in a
[**multi-class classification model**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class). The probabilities add up
to exactly 1.0. For example, the following table shows how softmax distributes
various probabilities:

| Image is a... | Probability |
|---|---|
| dog | .85 |
| cat | .13 |
| horse | .02 |

Softmax is also called **full softmax**.

Contrast with [**candidate sampling**](https://developers.google.com/machine-learning/glossary.md.txt#candidate_sampling).

#### Click the icon to see the math.

The softmax equation is as follows:
$$\\sigma_i = \\frac{e\^{\\text{z}_i}} {\\sum_{j=1}\^{j=K} {e\^{\\text{z}_j}}} $$ where:

- $\\sigma_i$ is the output vector. Each element of the output vector specifies the probability of this element. The sum of all the elements in the output vector is 1.0. The output vector contains the same number of elements as the input vector, $z$.
- $z$ is the input vector. Each element of the input vector contains a floating-point value.
- $K$ is the number of elements in the input vector (and the output vector).

For example, suppose the input vector is:

```
[1.2, 2.5, 1.8]
```

Therefore, softmax calculates the denominator as follows:
$$\\text{denominator} = e\^{1.2} + e\^{2.5} + e\^{1.8} = 21.552$$

The softmax probability of each element is therefore:
$$\\sigma_1 = \\frac{e\^{1.2}}{21.552} = 0.154 $$ $$\\sigma_2 = \\frac{e\^{2.5}}{21.552} = 0.565 $$ $$\\sigma_1 = \\frac{e\^{1.8}}{21.552} = 0.281 $$

So, the output vector is therefore:
$$\\sigma = \[0.154, 0.565, 0.281\]$$

The sum of the three elements in $\\sigma$ is 1.0. Phew!

*** ** * ** ***

See [Neural networks: Multi-class classification](https://developers.google.com/machine-learning/crash-course/neural-networks/multi-class.md.txt)
in Machine Learning Crash Course for more information.


## soft prompt tuning

#generativeAI

<br />

A technique for tuning a [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model)
for a particular task, without resource intensive
[**fine-tuning**](https://developers.google.com/machine-learning/glossary.md.txt#fine-tuning). Instead of retraining all the
[**weights**](https://developers.google.com/machine-learning/glossary.md.txt#weight) in the model, soft prompt tuning
automatically adjusts a [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) to achieve the same goal.

Given a textual prompt, soft prompt tuning
typically appends additional token embeddings to the prompt and uses
backpropagation to optimize the input.

A "hard" prompt contains actual tokens instead of token embeddings.


## sparse feature

#fundamentals

<br />

A [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) whose values are predominately zero or empty.
For example, a feature containing a single 1 value and a million 0 values is
sparse. In contrast, a [**dense feature**](https://developers.google.com/machine-learning/glossary.md.txt#dense_feature) has values that
are predominantly not zero or empty.

In machine learning, a surprising number of features are sparse features.
Categorical features are usually sparse features.
For example, of the 300 possible tree species in a forest, a single example
might identify just a *maple tree*. Or, of the millions
of possible videos in a video library, a single example might identify
just "Casablanca."

In a model, you typically represent sparse features with
[**one-hot encoding**](https://developers.google.com/machine-learning/glossary.md.txt#one-hot_encoding). If the one-hot encoding is big,
you might put an [**embedding layer**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_layer) on top of the
one-hot encoding for greater efficiency.


## sparse representation

#fundamentals

<br />

Storing only the *position(s)* of nonzero elements in a sparse feature.

For example, suppose a categorical feature named `species` identifies the 36
tree species in a particular forest. Further assume that each
[**example**](https://developers.google.com/machine-learning/glossary.md.txt#example) identifies only a single species.

You could use a one-hot vector to represent the tree species in each example.
A one-hot vector would contain a single `1` (to represent
the particular tree species in that example) and 35 `0`s (to represent the
35 tree species *not* in that example). So, the one-hot representation
of `maple` might look something like the following:


![A vector in which positions 0 through 23 hold the value 0, position
24 holds the value 1, and positions 25 through 35 hold the value 0.](https://developers.google.com/static/machine-learning/glossary/images/One-HotRepresentationOfASparseFeature.png)

Alternatively, sparse representation would simply identify the position of the
particular species. If `maple` is at position 24, then the sparse representation
of `maple` would simply be:

```
24
```

Notice that the sparse representation is much more compact than the one-hot
representation.

> [!NOTE]
> **Note:** You shouldn't pass a sparse representation as a direct feature input to a model. Instead, you should convert the sparse representation into a one-hot representation before training on it.

#### Click the icon for a slightly more complex example.


Suppose each example in your model must represent the words---but not
the order of those words---in an English sentence.
English consists of about 170,000 words, so English is a categorical
feature with about 170,000 elements. Most English sentences use an
extremely tiny fraction of those 170,000 words, so the set of words in a
single example is almost certainly going to be sparse data.

Consider the following sentence:

```
My dog is a great dog
```


You could use a variant of one-hot vector to represent the words in this
sentence. In this variant, multiple cells in the vector can contain
a nonzero value. Furthermore, in this variant, a cell can contain an integer
other than one. Although the words "my", "is", "a", and "great" appear only
once in the sentence, the word "dog" appears twice. Using this variant of
one-hot vectors to represent the words in this sentence yields the following
170,000-element vector:


![A vector of 170,000 integers. The number 1 is at vector position 0,
45770, 58906, and 91520. The number 2 is at position 26,100.
Zeroes are at the remaining 169,996 positions.](https://developers.google.com/static/machine-learning/glossary/images/One-HotRepresentationOfWordsInASentence.png)

A sparse representation of the same sentence would simply be:

```
0: 1
26100: 2
45770: 1
58906: 1
91520: 1
```

*** ** * ** ***

#### Click the icon if you are confused.

The term "sparse representation" confuses a lot of people because sparse
representation is itself *not a sparse vector*. Rather, sparse
representation is actually a *dense representation of a sparse vector*.
The synonym **index representation** is a little clearer than
"sparse representation."

*** ** * ** ***

See [Working with categorical data](https://developers.google.com/machine-learning/crash-course/categorical-data.md.txt)
in Machine Learning Crash Course for more information.


## sparse vector

#fundamentals

<br />

A vector whose values are mostly zeroes. See also [**sparse
feature**](https://developers.google.com/machine-learning/glossary#sparse_features) and [**sparsity**](https://developers.google.com/machine-learning/glossary.md.txt#sparsity).


## sparsity

#Metric

<br />

The number of elements set to zero (or null) in a vector or matrix divided
by the total number of entries in that vector or matrix. For example,
consider a 100-element matrix in which 98 cells contain zero. The calculation of
sparsity is as follows:
$$ {\\text{sparsity}} = \\frac{\\text{98}} {\\text{100}} = {\\text{0.98}} $$

**Feature sparsity** refers to the sparsity of a feature vector;
**model sparsity** refers to the sparsity of the model weights.


## spatial pooling

<br />

See [**pooling**](https://developers.google.com/machine-learning/glossary.md.txt#pooling).


## specificational coding

#generativeAI

<br />

The process of writing and maintaining a file in a human language (for example,
English) that describes software. You can then tell a generative AI model or
another software engineer to create the software that fulfills that description.

Automatically-generated code generally requires iteration. In specificational
coding, you iterate on the description file. By contrast, in
[**conversational coding**](https://developers.google.com/machine-learning/glossary.md.txt#conversational-coding), you iterate within the
prompt box. In practice, automatic code generation sometimes involves a
combination of *both* specificational coding and conversational coding.


## split

#df

<br />

In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), another name for a
[**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition).


## splitter

#df

<br />

While training a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), the routine
(and algorithm) responsible for finding the best
[**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition) at each [**node**](https://developers.google.com/machine-learning/glossary.md.txt#node-decision-tree).


## SPMD

<br />

Abbreviation for [**single program / multiple data**](https://developers.google.com/machine-learning/glossary.md.txt#single-program).


## SQuAD

#Metric

<br />

Acronym for **Stanford Question Answering Dataset** , introduced in the paper
[SQuAD: 100,000+ Questions for Machine Comprehension of Text](https://arxiv.org/abs/1606.05250).
The questions in this dataset come from people posing questions about
Wikipedia articles. Some of the questions in SQuAD have answers, but
other questions intentionally don't have answers. Therefore, you can use SQuAD
to evaluate an [**LLM's**](https://developers.google.com/machine-learning/glossary.md.txt#LLM) ability to do both of the following:

- Answer questions that *can* be answered.
- Identify questions that *cannot* be answered.

[**Exact match**](https://developers.google.com/machine-learning/glossary.md.txt#exact-match) in combination with
[**F~1~**](https://developers.google.com/machine-learning/glossary.md.txt#F1) are the most common metrics for
evaluating LLMs against SQuAD.


## squared hinge loss

#Metric

<br />

The square of the [**hinge loss**](https://developers.google.com/machine-learning/glossary.md.txt#hinge-loss). Squared hinge loss penalizes
outliers more harshly than regular hinge loss.


## squared loss

#fundamentals #Metric

<br />

Synonym for [**L~2~ loss**](https://developers.google.com/machine-learning/glossary.md.txt#L2_loss).


## staged training

<br />

A tactic of training a model in a sequence of discrete stages. The goal can be
either to speed up the training process, or to achieve better model quality.

An illustration of the progressive stacking approach is shown below:

- Stage 1 contains 3 hidden layers, stage 2 contains 6 hidden layers, and stage 3 contains 12 hidden layers.
- Stage 2 begins training with the weights learned in the 3 hidden layers of Stage 1. Stage 3 begins training with the weights learned in the 6 hidden layers of Stage 2.


![Three stages, which are labeled Stage 1, Stage 2, and Stage 3.
Each stage contains a different number of layers: Stage 1 contains
3 layers, Stage 2 contains 6 layers, and Stage 3 contains 12 layers.
The 3 layers from Stage 1 become the first 3 layers of Stage 2.
Similarly, the 6 layers from Stage 2 become the first 6 layers of
Stage 3.](https://developers.google.com/static/machine-learning/glossary/images/staged-training.png)

See also [**pipelining**](https://developers.google.com/machine-learning/glossary.md.txt#pipelining).


## state

#agent

<br />

In reinforcement learning, the parameter values that describe the current
configuration of the environment, which the [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent) uses to
choose an [**action**](https://developers.google.com/machine-learning/glossary.md.txt#action).


## state-action value function

<br />

Synonym for [**Q-function**](https://developers.google.com/machine-learning/glossary.md.txt#q-function).


## state machine agent

#agent

<br />

An [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent) whose workflows are constrained by rigid rules.
State machine agents generally make fewer mistakes than autonomous agents
but lack the freedom to adapt to situations outside their constraints.


## static

#fundamentals

<br />

Something done once rather than continuously.
The terms **static** and **offline** are synonyms.
The following are common uses of **static** and **offline** in machine
learning:

- **static model** (or **offline model**) is a model trained once and then used for a while.
- **static training** (or **offline training**) is the process of training a static model.
- **static inference** (or **offline inference**) is a process in which a model generates a batch of predictions at a time.

Contrast with [**dynamic**](https://developers.google.com/machine-learning/glossary.md.txt#dynamic).


## static inference

#fundamentals

<br />

Synonym for [**offline inference**](https://developers.google.com/machine-learning/glossary.md.txt#offline_inference).


## stationarity

#fundamentals

<br />

A feature whose values don't change across one or more dimensions, usually time.
For example, a feature whose values look about the same in 2021 and
2023 exhibits stationarity.

In the real world, very few features exhibit stationarity. Even features
synonymous with stability (like sea level) change over time.

Contrast with [**nonstationarity**](https://developers.google.com/machine-learning/glossary.md.txt#nonstationarity).


## step

<br />

A forward pass and backward pass of one [**batch**](https://developers.google.com/machine-learning/glossary.md.txt#batch).

See [**backpropagation**](https://developers.google.com/machine-learning/glossary.md.txt#backpropagation) for more information
on the forward pass and backward pass.


## step size

<br />

Synonym for [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate).


## stochastic gradient descent (SGD)

#fundamentals

<br />

A [**gradient descent**](https://developers.google.com/machine-learning/glossary.md.txt#gradient_descent) algorithm in which the
[**batch size**](https://developers.google.com/machine-learning/glossary.md.txt#batch_size) is one. In other words, SGD trains on
a single example chosen uniformly at
random from a [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set).

See [Linear regression: Hyperparameters](https://developers.google.com/machine-learning/crash-course/linear-regression/hyperparameters.md.txt)
in Machine Learning Crash Course for more information.


## stride

<br />

In a convolutional operation or pooling, the delta in each dimension of the
next series of input slices. For example, the following animation
demonstrates a (1,1) stride during a convolutional operation. Therefore,
the next input slice starts one position to the right of the previous input
slice. When the operation reaches the right edge, the next slice is all
the way over to the left but one position down.


![An input 5x5 matrix and a 3x3 convolutional filter. Because the
stride is (1,1), a convolutional filter will be applied 9 times. The first
convolutional slice evaluates the top-left 3x3 submatrix of the input
matrix. The second slice evaluates the top-middle 3x3
submatrix. The third convolutional slice evaluates the top-right 3x3
submatrix. The fourth slice evaluates the middle-left 3x3 submatrix.
The fifth slice evaluates the middle 3x3 submatrix. The sixth slice
evaluates the middle-right 3x3 submatrix. The seventh slice evaluates
the bottom-left 3x3 submatrix. The eighth slice evaluates the
bottom-middle 3x3 submatrix. The ninth slice evaluates the bottom-right 3x3
submatrix.](https://developers.google.com/static/machine-learning/glossary/images/AnimatedConvolution.gif)

The preceding example demonstrates a two-dimensional stride. If the input
matrix is three-dimensional, the stride would also be three-dimensional.


## structural risk minimization (SRM)

<br />

An algorithm that balances two goals:

- The need to build the most predictive model (for example, lowest loss).
- The need to keep the model as simple as possible (for example, strong regularization).

For example, a function that minimizes loss+regularization on the
training set is a structural risk minimization algorithm.

Contrast with [**empirical risk minimization**](https://developers.google.com/machine-learning/glossary.md.txt#ERM).


## sub-agent

#agent

<br />

A specialized, narrowly focused model invoked by a manager agent
to handle a specific subset of a larger problem.
Sub-agents typically have a narrower [**action space**](https://developers.google.com/machine-learning/glossary.md.txt#action-space)
than agents.


## subsampling

<br />

See [**pooling**](https://developers.google.com/machine-learning/glossary.md.txt#pooling).


## subword token

<br />

In [**language models**](https://developers.google.com/machine-learning/glossary.md.txt#language-model), a [**token**](https://developers.google.com/machine-learning/glossary.md.txt#token) that is a
substring of a word, which may be the entire word.

For example, a word like "itemize" might be broken up into the pieces "item"
(a root word) and "ize" (a suffix), each of which is represented by its own
token. Splitting uncommon words into such pieces, called subwords, allows
language models to operate on the word's more common constituent parts,
such as prefixes and suffixes.

Conversely, common words like "going" might not be broken up and might be
represented by a single token.


## summary

#TensorFlow

<br />

In TensorFlow, a value or set of values calculated at a particular
[**step**](https://developers.google.com/machine-learning/glossary.md.txt#step), usually used for tracking model metrics during training.


## SuperGLUE

#Metric

<br />

An ensemble of datasets for rating an LLM's overall ability to understand
and generate text. The ensemble consists of the following datasets:

- [**Boolean Questions (BoolQ)**](https://developers.google.com/machine-learning/glossary.md.txt#Boolean-Questions)
- [**CommitmentBank (CB)**](https://developers.google.com/machine-learning/glossary.md.txt#CommitmentBank)
- [**Choice of Plausible Alternatives (COPA)**](https://developers.google.com/machine-learning/glossary.md.txt#Choice-of-Plausible-Alternatives)
- [**Multi-sentence Reading Comprehension (MultiRC)**](https://developers.google.com/machine-learning/glossary.md.txt#Multi-sentence-Reading-Comprehension)
- [**Reading Comprehension with Commonsense Reasoning Dataset (ReCoRD)**](https://developers.google.com/machine-learning/glossary.md.txt#Reading-Comprehension-with-Commonsense-Reasoning-Dataset)
- [**Recognizing Textual Entailment (RTE)**](https://developers.google.com/machine-learning/glossary.md.txt#Recognizing-Textual-Entailment)
- [**Words in Context (WiC)**](https://developers.google.com/machine-learning/glossary.md.txt#Words-in-Context)
- [**Winograd Schema Challenge (WSC)**](https://developers.google.com/machine-learning/glossary.md.txt#Winograd-Schema-Challenge)

For details, see
[SuperGLUE: A Stickier Benchmark for General-Purpose Language Understanding Systems](https://arxiv.org/pdf/1905.00537).


## supervised machine learning

#fundamentals

<br />

Training a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) from [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) and their
corresponding [**labels**](https://developers.google.com/machine-learning/glossary.md.txt#label). Supervised machine learning is analogous
to learning a subject by studying a set of questions and their
corresponding answers. After mastering the mapping between questions and
answers, a student can then provide answers to new (never-before-seen)
questions on the same topic.

Compare with
[**unsupervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#unsupervised_machine_learning).

See [Supervised Learning](https://developers.google.com/machine-learning/intro-to-ml/supervised.md.txt)
in the Introduction to ML course for more information.


## synthetic feature

#fundamentals

<br />

A [**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) not present among the input features, but
assembled from one or more of them. Methods for creating synthetic features
include the following:

- [**Bucketing**](https://developers.google.com/machine-learning/glossary.md.txt#bucketing) a continuous feature into range bins.
- Creating a [**feature cross**](https://developers.google.com/machine-learning/glossary.md.txt#feature_cross).
- Multiplying (or dividing) one feature value by other feature value(s) or by itself. For example, if `a` and `b` are input features, then the following are examples of synthetic features:
  - ab
  - a^2^
- Applying a transcendental function to a feature value. For example, if `c` is an input feature, then the following are examples of synthetic features:
  - sin(c)
  - ln(c)

Features created by [**normalizing**](https://developers.google.com/machine-learning/glossary.md.txt#normalization) or [**scaling**](https://developers.google.com/machine-learning/glossary.md.txt#scaling)
alone are not considered synthetic features.


## T

<br />


## T5

<br />

A text-to-text [**transfer learning**](https://developers.google.com/machine-learning/glossary.md.txt#transfer_learning) [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model)
introduced by
[Google AI in 2020](https://arxiv.org/pdf/1910.10683.pdf).
T5 is an [**encoder**](https://developers.google.com/machine-learning/glossary.md.txt#encoder)-[**decoder**](https://developers.google.com/machine-learning/glossary.md.txt#decoder) model, based on the
[**Transformer**](https://developers.google.com/machine-learning/glossary.md.txt#transformer) architecture, trained on an extremely large
dataset. It is effective at a variety of natural language processing tasks,
such as generating text, translating languages, and answering questions in
a conversational manner.

T5 gets its name from the five letter Ts in "Text-to-Text Transfer Transformer."


## T5X

<br />

An open-source, [**machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#machine_learning) framework designed
to build and [**train**](https://developers.google.com/machine-learning/glossary.md.txt#training) large-scale natural language processing
(NLP) models. [**T5**](https://developers.google.com/machine-learning/glossary.md.txt#T5) is implemented on the T5X codebase (which is
built on [**JAX**](https://developers.google.com/machine-learning/glossary.md.txt#JAX) and [**Flax**](https://developers.google.com/machine-learning/glossary.md.txt#flax)).


## tabular Q-learning

<br />

In [**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning), implementing
[**Q-learning**](https://developers.google.com/machine-learning/glossary.md.txt#q-learning) by using a table to store the
[**Q-functions**](https://developers.google.com/machine-learning/glossary.md.txt#q-function) for every combination of
[**state**](https://developers.google.com/machine-learning/glossary.md.txt#state) and [**action**](https://developers.google.com/machine-learning/glossary.md.txt#action).


## target

<br />

Synonym for [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label).


## target network

<br />

In [**Deep Q-learning**](https://developers.google.com/machine-learning/glossary.md.txt#q-learning), a neural network that is a stable
approximation of the main neural network, where the main neural network
implements either a [**Q-function**](https://developers.google.com/machine-learning/glossary.md.txt#q-function) or a [**policy**](https://developers.google.com/machine-learning/glossary.md.txt#policy).
Then, you can train the main network on the Q-values predicted by the target
network. Therefore, you prevent the feedback loop that occurs when the main
network trains on Q-values predicted by itself. By avoiding this feedback,
training stability increases.


## task

<br />

A problem that can be solved using machine learning techniques, such as:

- [**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model)
- [**regression**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model)
- [**clustering**](https://developers.google.com/machine-learning/glossary.md.txt#clustering)
- [**anomaly detection**](https://developers.google.com/machine-learning/glossary.md.txt#anomaly-detection)


## task decomposition

<br />

Breaking down a large goal into atomic, executable steps.
Agents handle certain problems by performing task decomposition.


## temperature

#generativeAI

<br />

A [**hyperparameter**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter) that controls the degree of randomness
of a model's output. Higher temperatures result in more random output,
while lower temperatures result in less random output.

Choosing the best temperature depends on the specific application and
or string values.


## temporal data

<br />

Data recorded at different points in time. For example, winter coat sales
recorded for each day of the year would be temporal data.


## Tensor

#TensorFlow

<br />

The primary data structure in TensorFlow programs. Tensors are N-dimensional
(where N could be very large) data structures, most commonly scalars, vectors,
or matrixes. The elements of a Tensor can hold integer, floating-point, or
string values.


## TensorBoard

#TensorFlow

<br />

The dashboard that displays the summaries saved during the execution of one or
more TensorFlow programs.


## TensorFlow

#TensorFlow

<br />

A large-scale, distributed, machine learning platform. The term also refers to
the base API layer in the TensorFlow stack, which supports general computation
on dataflow graphs.

Although TensorFlow is primarily used for machine learning, you may also use
TensorFlow for non-ML tasks that require numerical computation using
dataflow graphs.


## TensorFlow Playground

#TensorFlow

<br />

A program that visualizes how different
[**hyperparameters**](https://developers.google.com/machine-learning/glossary.md.txt#hyperparameter) influence model
(primarily neural network) training.
Go to
<http://playground.tensorflow.org>
to experiment with TensorFlow Playground.


## TensorFlow Serving

#TensorFlow

<br />

A platform to deploy trained models in production.


## Tensor Processing Unit (TPU)

#TensorFlow #GoogleCloud

<br />

An application-specific integrated circuit (ASIC) that optimizes the
performance of machine learning workloads. These ASICs are deployed as
multiple [**TPU chips**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_chip) on a [**TPU device**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_device).


## Tensor rank

#TensorFlow

<br />

See [**rank (Tensor)**](https://developers.google.com/machine-learning/glossary.md.txt#rank_Tensor).


## Tensor shape

#TensorFlow

<br />

The number of elements a [**Tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) contains in various dimensions.
For example, a `[5, 10]` Tensor has a shape of 5 in one dimension and 10
in another.


## Tensor size

#TensorFlow

<br />

The total number of scalars a [**Tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) contains. For example, a
`[5, 10]` Tensor has a size of 50.


## TensorStore

<br />

A [library](https://google.github.io/tensorstore/) for efficiently reading and
writing large multi-dimensional arrays.


## termination condition

#agent

<br />

In [**agentic**](https://developers.google.com/machine-learning/glossary.md.txt#agent) AI, the predefined criteria that tell the agent
to stop iterating. For example, here are a few possible termination conditions:

- The agent successfully completed the goal.
- The agent can't use any more resources.
- A [**human-in-the-loop**](https://developers.google.com/machine-learning/glossary.md.txt#human-in-the-loop) has detected a problem.

In [**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning), the conditions that
determine when an [**episode**](https://developers.google.com/machine-learning/glossary.md.txt#episode) ends, such as when the agent reaches
a certain state or exceeds a threshold number of state transitions.
For example, in [tic-tac-toe](https://wikipedia.org/wiki/Tic-tac-toe) (also
known as noughts and crosses), an episode terminates either when a player marks
three consecutive spaces or when all spaces are marked.


## test

#df

<br />

In a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree), another name for a
[**condition**](https://developers.google.com/machine-learning/glossary.md.txt#condition).


## test loss

#fundamentals #Metric

<br />

A [**metric**](https://developers.google.com/machine-learning/glossary.md.txt#metric) representing a model's [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss) against
the [**test set**](https://developers.google.com/machine-learning/glossary.md.txt#test_set). When building a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model), you
typically try to minimize test loss. That's because a low test loss is a
stronger quality signal than a low [**training loss**](https://developers.google.com/machine-learning/glossary.md.txt#training-loss) or
low [**validation loss**](https://developers.google.com/machine-learning/glossary.md.txt#validation-loss).

A large gap between test loss and training loss or validation loss sometimes
suggests that you need to increase the
[**regularization rate**](https://developers.google.com/machine-learning/glossary.md.txt#regularization_rate).


## test set

<br />

A subset of the [**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) reserved for testing
a trained [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model).

Traditionally, you divide examples in the dataset into the following three
distinct subsets:

- a [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set)
- a [**validation set**](https://developers.google.com/machine-learning/glossary.md.txt#validation_set)
- a test set

Each example in a dataset should belong to only one of the preceding subsets.
For instance, a single example shouldn't belong to both the training set and
the test set.

The training set and validation set are both closely tied to training a model.
Because the test set is only indirectly associated with training,
[**test loss**](https://developers.google.com/machine-learning/glossary.md.txt#test-loss) is a less biased, higher quality metric than
[**training loss**](https://developers.google.com/machine-learning/glossary.md.txt#training-loss) or [**validation loss**](https://developers.google.com/machine-learning/glossary.md.txt#validation-loss).

See [Datasets: Dividing the original dataset](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets.md.txt)
in Machine Learning Crash Course for more information.


## text span

<br />

The array index span associated with a specific subsection of a text string.
For example, the word `good` in the Python string `s="Be good now"` occupies
the text span from 3 to 6.


## tf.Example

#TensorFlow

<br />

A standard
[protocol buffer](https://developers.google.com/protocol-buffers/)
for describing input data for machine learning model training or inference.


## tf.keras

#TensorFlow

<br />

An implementation of [**Keras**](https://developers.google.com/machine-learning/glossary.md.txt#Keras) integrated into
[**TensorFlow**](https://developers.google.com/machine-learning/glossary.md.txt#TensorFlow).


## threshold (for decision trees)

#df

<br />

In an [**axis-aligned condition**](https://developers.google.com/machine-learning/glossary.md.txt#axis-aligned-condition), the value that a
[**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) is being compared against. For example, 75 is the
threshold value in the following condition:

```
grade >= 75
```

> [!NOTE]
> This form of the term **threshold** is different than [**classification threshold**](https://developers.google.com/machine-learning/glossary.md.txt#classification_threshold).

See [Exact splitter for binary classification with numerical features](https://developers.google.com/machine-learning/decision-forests/binary-classification.md.txt)
in the Decision Forests course for more information.


## time series analysis

#clustering

<br />

A subfield of machine learning and statistics that analyzes
[**temporal data**](https://developers.google.com/machine-learning/glossary.md.txt#temporal-data). Many types of machine learning
problems require time series analysis, including classification, clustering,
forecasting, and anomaly detection. For example, you could use
time series analysis to forecast the future sales of winter coats by month
based on historical sales data.


## timestep

<br />

One "unrolled" cell within a
[**recurrent neural network**](https://developers.google.com/machine-learning/glossary.md.txt#recurrent_neural_network).
For example, the following figure shows three timesteps (labeled with
the subscripts t-1, t, and t+1):


![Three timesteps in a recurrent neural network. The output of the
first timestep becomes input to the second timestep. The output
of the second timestep becomes input to the third timestep.](https://developers.google.com/static/machine-learning/glossary/images/Simple_RNN.svg)


## token

<br />

In a [**language model**](https://developers.google.com/machine-learning/glossary.md.txt#language-model), the atomic unit that the model is
training on and making predictions on. A token is typically one of the
following:

- a word---for example, the phrase "dogs like cats" consists of three word tokens: "dogs", "like", and "cats".
- a character---for example, the phrase "bike fish" consists of nine character tokens. (Note that the blank space counts as one of the tokens.)
- subwords---in which a single word can be a single token or multiple tokens. A subword consists of a root word, a prefix, or a suffix. For example, a language model that uses subwords as tokens might view the word "dogs" as two tokens (the root word "dog" and the plural suffix "s"). That same language model might view the single word "taller" as two subwords (the root word "tall" and the suffix "er").

In domains outside of language models, tokens can represent other kinds of
atomic units. For example, in computer vision, a token might be a subset
of an image.

See [Large language models](https://developers.google.com/machine-learning/crash-course/llm.md.txt)
in Machine Learning Crash Course for more information.


## tokenizer

<br />

A system or algorithm that translates a sequence of input data into
[**tokens**](https://developers.google.com/machine-learning/glossary.md.txt#token).

Most modern [**foundation models**](https://developers.google.com/machine-learning/glossary.md.txt#foundation-model) are
[**multimodal**](https://developers.google.com/machine-learning/glossary.md.txt#multimodal-model). A tokenizer for a multimodal system
must translate each input type into the appropriate format. For example,
given input data consisting of both text and graphics, the tokenizer might
translate input text into subwords and input images into small patches.
The tokenizer must then convert all the tokens into a single unified embedding
space, which enables the model to "understand" a stream of multimodal input.


## top-k accuracy

#Metric

<br />

The percentage of times that a "target label" appears within the first *k*
positions of generated lists. The lists could be personalized recommendations
or a list of items ordered by [**softmax**](https://developers.google.com/machine-learning/glossary.md.txt#softmax).

Top-k accuracy is also known as **accuracy at k**.

> [!NOTE]
> **Note:** The target label could be any class (not necessarily the [**ground truth**](https://developers.google.com/machine-learning/glossary.md.txt#ground-truth) class), so top-k accuracy is not always equivalent to traditional [**accuracy**](https://developers.google.com/machine-learning/glossary.md.txt#accuracy).

#### Click the icon for an example.

Consider a machine learning system that uses softmax to identify
tree probabilities based on a picture of tree leaves. The following table shows
output lists generated from five input tree pictures. Each row contains a target
label and the five most likely trees. For example, when the target label was
*maple*, the machine learning model identified *elm* as the most
likely tree, *oak* as the second most likely tree, and so on.

| Target label | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| maple | elm | oak | **maple** | beech | poplar |
| dogwood | oak | **dogwood** | poplar | hickory | maple |
| oak | **oak** | basswood | locust | alder | linden |
| linden | maple | paw-paw | oak | basswood | poplar |
| oak | locust | linden | **oak** | maple | paw-paw |

The target label appears in the first position only once, so the
top-1 accuracy is:
$$\\text{top-1 accuracy} = \\frac{\\text{1}} {\\text{5}} = 0.2$$

The target label appears in one of the top three positions four times,
so the top-3 accuracy is:
$$\\text{top-1 accuracy} = \\frac{\\text{4}} {\\text{5}} = 0.8$$

*** ** * ** ***


## tower

<br />

A component of a [**deep neural network**](https://developers.google.com/machine-learning/glossary.md.txt#deep_neural_network) that is
itself a deep neural network. In some cases, each tower reads from an
independent data source, and those towers stay independent until their
output is combined in a final layer. In other cases, (for example, in
the [**encoder**](https://developers.google.com/machine-learning/glossary.md.txt#encoder) and [**decoder**](https://developers.google.com/machine-learning/glossary.md.txt#decoder) tower of
many [**Transformers**](https://developers.google.com/machine-learning/glossary.md.txt#Transformer)), towers have cross-connections
to each other.


## toxicity

#Metric

<br />

The degree to which content is abusive, threatening, or offensive. Many machine
learning models can identify, measure, and classify toxicity. Most of these
models identify toxicity along multiple parameters, such as the level of
abusive language and the level of threatening language.


## TPU

#TensorFlow #GoogleCloud

<br />

Abbreviation for [**Tensor Processing Unit**](https://developers.google.com/machine-learning/glossary.md.txt#TPU).


## TPU chip

#TensorFlow #GoogleCloud

<br />

A programmable linear algebra accelerator with on-chip high bandwidth memory
that is optimized for machine learning workloads.
Multiple TPU chips are deployed on a [**TPU device**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_device).


## TPU device

#TensorFlow #GoogleCloud

<br />

A printed circuit board (PCB) with multiple [**TPU chips**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_chip),
high bandwidth network interfaces, and system cooling hardware.


## TPU node

#TensorFlow #GoogleCloud

<br />

A TPU resource on Google Cloud with a specific
[**TPU type**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_type). The TPU node connects to your
[VPC Network](https://cloud.google.com/vpc/docs/) from a
[peer VPC network](https://cloud.google.com/vpc/docs/vpc-peering).
TPU nodes are a resource defined in the
[Cloud TPU API](https://cloud.google.com/tpu/docs/reference/rest/v1/projects.locations.nodes).


## TPU Pod

#TensorFlow #GoogleCloud

<br />

A specific configuration of [**TPU devices**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_device) in a Google
data center. All of the devices in a TPU Pod are connected to one another
over a dedicated high-speed network. A TPU Pod is the largest configuration of
[**TPU devices**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_device) available for a specific TPU version.


## TPU resource

#TensorFlow #GoogleCloud

<br />

A TPU entity on Google Cloud that you create, manage, or consume. For
example, [**TPU nodes**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_node) and [**TPU types**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_type) are
TPU resources.


## TPU slice

#TensorFlow #GoogleCloud

<br />

A TPU slice is a fractional portion of the [**TPU devices**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_device) in
a [**TPU Pod**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_Pod). All of the devices in a TPU slice are connected
to one another over a dedicated high-speed network.


## TPU type

#TensorFlow #GoogleCloud

<br />

A configuration of one or more [**TPU devices**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_device) with a specific
TPU hardware version. You select a TPU type when you create
a [**TPU node**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_node) on Google Cloud. For example, a `v2-8`
TPU type is a single TPU v2 device with 8 cores. A `v3-2048` TPU type has 256
networked TPU v3 devices and a total of 2048 cores. TPU types are a resource
defined in the
[Cloud TPU API](https://cloud.google.com/tpu/docs/reference/rest/v1/projects.locations.acceleratorTypes).


## TPU worker

#TensorFlow #GoogleCloud

<br />

A process that runs on a host machine and executes machine learning programs
on [**TPU devices**](https://developers.google.com/machine-learning/glossary.md.txt#TPU_device).


## training

#fundamentals

<br />

The process of determining the ideal [**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter) (weights and
biases) comprising a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model). During training, a system reads in
[**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) and gradually adjusts parameters. Training uses each
example anywhere from a few times to billions of times.

See [Supervised Learning](https://developers.google.com/machine-learning/intro-to-ml/supervised.md.txt)
in the Introduction to ML course for more information.


## training loss

#fundamentals #Metric

<br />

A [**metric**](https://developers.google.com/machine-learning/glossary.md.txt#metric) representing a model's [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss) during a
particular training iteration. For example, suppose the loss function
is [**Mean Squared Error**](https://developers.google.com/machine-learning/glossary.md.txt#MSE). Perhaps the training loss (the Mean
Squared Error) for the 10th iteration is 2.2, and the training loss for
the 100th iteration is 1.9.

A [**loss curve**](https://developers.google.com/machine-learning/glossary.md.txt#loss_curve) plots training loss versus the number of
iterations. A loss curve provides the following hints about training:

- A downward slope implies that the model is improving.
- An upward slope implies that the model is getting worse.
- A flat slope implies that the model has reached [**convergence**](https://developers.google.com/machine-learning/glossary.md.txt#convergence).

For example, the following somewhat idealized [**loss curve**](https://developers.google.com/machine-learning/glossary.md.txt#loss_curve)
shows:

- A steep downward slope during the initial iterations, which implies rapid model improvement.
- A gradually flattening (but still downward) slope until close to the end of training, which implies continued model improvement at a somewhat slower pace then during the initial iterations.
- A flat slope towards the end of training, which suggests convergence.


![The plot of training loss versus iterations. This loss curve starts
with a steep downward slope. The slope gradually flattens until the
slope becomes zero.](https://developers.google.com/static/machine-learning/glossary/images/TrainingLoss.png)

Although training loss is important, see also
[**generalization**](https://developers.google.com/machine-learning/glossary.md.txt#generalization).


## training-serving skew

#fundamentals

<br />

The difference between a model's performance during
[**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) and that same model's performance during
[**serving**](https://developers.google.com/machine-learning/glossary.md.txt#serving).


## training set

#fundamentals

<br />

The subset of the [**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) used to train a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model).

Traditionally, examples in the dataset are divided into the following three
distinct subsets:

- a training set
- a [**validation set**](https://developers.google.com/machine-learning/glossary.md.txt#validation_set)
- a [**test set**](https://developers.google.com/machine-learning/glossary.md.txt#test_set)

Ideally, each example in the dataset should belong to only one of the
preceding subsets. For example, a single example shouldn't belong to
both the training set and the validation set.

See [Datasets: Dividing the original dataset](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets.md.txt)
in Machine Learning Crash Course for more information.


## trajectory

<br />

In [**reinforcement learning**](https://developers.google.com/machine-learning/glossary.md.txt#reinforcement_learning), a sequence of
[tuples](https://wikipedia.org/wiki/Tuple) that represent
a sequence of [**state**](https://developers.google.com/machine-learning/glossary.md.txt#state) transitions of the [**agent**](https://developers.google.com/machine-learning/glossary.md.txt#agent),
where each tuple corresponds to the state, [**action**](https://developers.google.com/machine-learning/glossary.md.txt#action),
[**reward**](https://developers.google.com/machine-learning/glossary.md.txt#reward), and next state for a given state transition.


## transfer learning

<br />

Transferring information from one machine learning task to another.
For example, in multi-task learning, a single model solves multiple tasks,
such as a [**deep model**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model) that has different output nodes for
different tasks. Transfer learning might involve transferring knowledge
from the solution of a simpler task to a more complex one, or involve
transferring knowledge from a task where there is more data to one where
there is less data.

Most machine learning systems solve a *single* task. Transfer learning is a
baby step towards artificial intelligence in which a single program can solve
*multiple* tasks.


## Transformer

<br />

A [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) architecture developed at Google that
relies on [**self-attention**](https://developers.google.com/machine-learning/glossary.md.txt#self-attention) mechanisms to transform a
sequence of input embeddings into a sequence of output
embeddings without relying on [**convolutions**](https://developers.google.com/machine-learning/glossary.md.txt#convolution) or
[**recurrent neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#recurrent_neural_network). A Transformer can be
viewed as a stack of self-attention layers.

A Transformer can include any of the following:

- an [**encoder**](https://developers.google.com/machine-learning/glossary.md.txt#encoder)
- a [**decoder**](https://developers.google.com/machine-learning/glossary.md.txt#decoder)
- both an encoder and decoder

An **encoder** transforms a sequence of embeddings into a new sequence of the
same length. An encoder includes N identical layers, each of which contains two
sub-layers. These two sub-layers are applied at each position of the input
embedding sequence, transforming each element of the sequence into a new
embedding. The first encoder sub-layer aggregates information from across the
input sequence. The second encoder sub-layer transforms the aggregated
information into an output embedding.

A **decoder** transforms a sequence of input embeddings into a sequence of
output embeddings, possibly with a different length. A decoder also includes
N identical layers with three sub-layers, two of which are similar to the
encoder sub-layers. The third decoder sub-layer takes the output of the
encoder and applies the [**self-attention**](https://developers.google.com/machine-learning/glossary.md.txt#self-attention) mechanism to
gather information from it.

The blog post [Transformer: A Novel Neural Network Architecture for Language
Understanding](https://ai.googleblog.com/2017/08/transformer-novel-neural-network.html)
provides a good introduction to Transformers.

See [LLMs: What's a large language model?](https://developers.google.com/machine-learning/crash-course/llm/transformers.md.txt)
in Machine Learning Crash Course for more information.


## translational invariance

<br />

In an image classification problem, an algorithm's ability to successfully
classify images even when the position of objects within the image changes.
For example, the algorithm can still identify a dog, whether it is in the
center of the frame or at the left end of the frame.

See also [**size invariance**](https://developers.google.com/machine-learning/glossary.md.txt#size_invariance) and
[**rotational invariance**](https://developers.google.com/machine-learning/glossary.md.txt#rotational_invariance).


## tree-of-thought prompting (ToT)

<br />

A sophisticated prompting strategy that encourages an LLM to pursue and refine
the most promising intermediate solutions and to abandon the rest.
Tree-of-thought prompting uses an algorithm like the following:

1. Divide a complex problem into different branches (potential strategies), each comprised of multiple steps.
2. Prompt the LLM to work on each branch independently.
3. Ask the LLM to evaluate the quality of the solution to each branch after each step.
4. Continue refining the most promising branch(es); abandon the rest.
5. If a promising branch eventually fails, backtrack and try other promising steps.


## trigram

<br />

An [**N-gram**](https://developers.google.com/machine-learning/glossary.md.txt#N-gram) in which N=3.


## Trivia Question Answering

#Metric

<br />

Datasets to evaluate an LLM's ability to answer trivia questions.
Each dataset contains question-answer pairs authored by trivia enthusiasts.
Different datasets are grounded by different sources, including:

- Web search (TriviaQA)
- Wikipedia (TriviaQA_wiki)

For more information see
[TriviaQA: A Large Scale Distantly Supervised Challenge Dataset for Reading Comprehension](https://arxiv.org/pdf/1705.03551.pdf).


## true negative (TN)

#fundamentals #Metric

<br />

An example in which the model *correctly* predicts the
[**negative class**](https://developers.google.com/machine-learning/glossary.md.txt#negative_class). For example, the model infers that
a particular email message is *not spam* , and that email message really is
*not spam*.


## true positive (TP)

#fundamentals #Metric

<br />

An example in which the model *correctly* predicts the
[**positive class**](https://developers.google.com/machine-learning/glossary.md.txt#positive_class). For example, the model infers that
a particular email message is spam, and that email message really is spam.


## true positive rate (TPR)

#fundamentals #Metric

<br />

Synonym for [**recall**](https://developers.google.com/machine-learning/glossary.md.txt#recall). That is:
$$\\text{true positive rate} = \\frac {\\text{true positives}} {\\text{true positives} + \\text{false negatives}}$$

True positive rate is the y-axis in an [**ROC curve**](https://developers.google.com/machine-learning/glossary.md.txt#ROC).


## TTL

<br />

Abbreviation for [**time to live**](https://developers.google.com/machine-learning/glossary.md.txt#time-to-live).


## Typologically Diverse Question Answering (TyDi QA)

#Metric

<br />

A large dataset for evaluating an LLM's proficiency in answering questions.
The dataset contains question and answer pairs in many languages.

For details, see
[TyDi QA: A Benchmark for Information-Seeking Question Answering in Typologically Diverse Languages](https://arxiv.org/abs/2003.05002).


## U

<br />


## UCR

<br />

Abbreviation for [**unsupported-claim rate**](https://developers.google.com/machine-learning/glossary.md.txt#unsupported-claim-rate).


## Ultra

#generativeAI

<br />

The [**Gemini model**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini-models) with the most
[**parameters**](https://developers.google.com/machine-learning/glossary.md.txt#parameter).
See [Gemini Ultra](https://deepmind.google/models/gemini/ultra/)
for details.

See also [**Pro**](https://developers.google.com/machine-learning/glossary.md.txt#Pro) and [**Nano**](https://developers.google.com/machine-learning/glossary.md.txt#Nano).


## unawareness (to a sensitive attribute)

#responsible

<br />

A situation in which [**sensitive attributes**](https://developers.google.com/machine-learning/glossary.md.txt#sensitive_attribute) are
present, but not included in the training data. Because sensitive attributes
are often correlated with other attributes of one's data, a model trained
with unawareness about a sensitive attribute could still have
[**disparate impact**](https://developers.google.com/machine-learning/glossary.md.txt#disparate_impact) with respect to that attribute,
or violate other [**fairness constraints**](https://developers.google.com/machine-learning/glossary.md.txt#fairness_constraint).


## underfitting

#fundamentals

<br />

Producing a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) with poor predictive ability because the model
hasn't fully captured the complexity of the training data. Many problems
can cause underfitting, including:

- Training on the wrong set of [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature).
- Training for too few [**epochs**](https://developers.google.com/machine-learning/glossary.md.txt#epoch) or at too low a [**learning rate**](https://developers.google.com/machine-learning/glossary.md.txt#learning_rate).
- Training with too high a [**regularization rate**](https://developers.google.com/machine-learning/glossary.md.txt#regularization_rate).
- Providing too few [**hidden layers**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer) in a deep neural network.

See [Overfitting](https://developers.google.com/machine-learning/crash-course/overfitting/overfitting.md.txt)
in Machine Learning Crash Course for more information.


## undersampling

<br />

Removing [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) from the
[**majority class**](https://developers.google.com/machine-learning/glossary.md.txt#majority_class) in a
[**class-imbalanced dataset**](https://developers.google.com/machine-learning/glossary.md.txt#class_imbalanced_data_set) in order to
create a more balanced [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set).

For example, consider a dataset in which the ratio of the majority class to
the [**minority class**](https://developers.google.com/machine-learning/glossary.md.txt#minority_class) is 20:1. To overcome this class
imbalance, you could create a training set consisting of *all* of the minority
class examples but only a *tenth* of the majority class examples, which would
create a training-set class ratio of 2:1. Thanks to undersampling, this more
balanced training set might produce a better model. Alternatively, this
more balanced training set might contain insufficient examples to train an
effective model.

Contrast with [**oversampling**](https://developers.google.com/machine-learning/glossary.md.txt#oversampling).


## unidirectional

<br />

A system that only evaluates the text that *precedes* a target section of text.
In contrast, a bidirectional system evaluates both the
text that *precedes* and *follows* a target section of text.
See [**bidirectional**](https://developers.google.com/machine-learning/glossary.md.txt#bidirectional) for more details.


## unidirectional language model

<br />

A [**language model**](https://developers.google.com/machine-learning/glossary.md.txt#language-model) that bases its probabilities only on the
[**tokens**](https://developers.google.com/machine-learning/glossary.md.txt#token) appearing *before* , not *after* , the target token(s).
Contrast with [**bidirectional language model**](https://developers.google.com/machine-learning/glossary.md.txt#bidirectional-language-model).


## unlabeled example

#fundamentals

<br />

An example that contains [**features**](https://developers.google.com/machine-learning/glossary.md.txt#feature) but no [**label**](https://developers.google.com/machine-learning/glossary.md.txt#label).
For example, the following table shows three unlabeled examples from a house
valuation model, each with three features but no house value:

| Number of bedrooms | Number of bathrooms | House age |
|---|---|---|
| 3 | 2 | 15 |
| 2 | 1 | 72 |
| 4 | 2 | 34 |

In [**supervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning),
models train on labeled examples and make predictions on
[**unlabeled examples**](https://developers.google.com/machine-learning/glossary.md.txt#unlabeled_example).

In [**semi-supervised**](https://developers.google.com/machine-learning/glossary.md.txt#semi-supervised_learning) and
[**unsupervised**](https://developers.google.com/machine-learning/glossary.md.txt#unsupervised_machine_learning) learning,
unlabeled examples are used during training.

Contrast unlabeled example with [**labeled example**](https://developers.google.com/machine-learning/glossary.md.txt#labeled_example).


## unsupervised machine learning

#clustering #fundamentals

<br />

Training a [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) to find patterns in a dataset, typically an
unlabeled dataset.

The most common use of unsupervised machine learning is to
[**cluster**](https://developers.google.com/machine-learning/glossary.md.txt#clustering) data
into groups of similar examples. For example, an unsupervised machine
learning algorithm can cluster songs based on various properties
of the music. The resulting clusters can become an input to other machine
learning algorithms (for example, to a music recommendation service).
Clustering can help when useful labels are scarce or absent.
For example, in domains such as anti-abuse and fraud, clusters can help
humans better understand the data.

Contrast with [**supervised machine learning**](https://developers.google.com/machine-learning/glossary.md.txt#supervised_machine_learning).

#### Click the icon for additional notes.


Another example of unsupervised machine learning is
[principal component analysis (PCA)](https://wikipedia.org/wiki/Principal_component_analysis).
For example, applying PCA on a
dataset containing the contents of millions of shopping carts might reveal
that shopping carts containing lemons frequently also contain antacids.

*** ** * ** ***

See [What is Machine Learning?](https://developers.google.com/machine-learning/intro-to-ml/what-is-ml.md.txt)
in the Introduction to ML course for more information.


## unsupported-claim rate (UCR)

#Metric

<br />

The percentage of claims in a [**response**](https://developers.google.com/machine-learning/glossary.md.txt#response) that aren't
[**grounded**](https://developers.google.com/machine-learning/glossary.md.txt#grounding). For example, if an LLM's response makes
10 claims but only 1 is grounded, the UCR is 90%.

A high UCR implies that an LLM is [**hallucinating**](https://developers.google.com/machine-learning/glossary.md.txt#hallucination)
too frequently.

See also [**citation precision**](https://developers.google.com/machine-learning/glossary.md.txt#citation-precision) and
[**citation recall**](https://developers.google.com/machine-learning/glossary.md.txt#citation-recall).


## uplift modeling

<br />

A modeling technique, commonly used in marketing, that models the
"causal effect" (also known as the "incremental impact") of a
"treatment" on an "individual." Here are two examples:

- Doctors might use uplift modeling to predict the mortality decrease (causal effect) of a medical procedure (treatment) depending on the age and medical history of a patient (individual).
- Marketers might use uplift modeling to predict the increase in probability of a purchase (causal effect) due to an advertisement (treatment) on a person (individual).

Uplift modeling differs from [**classification**](https://developers.google.com/machine-learning/glossary.md.txt#classification_model) or
[**regression**](https://developers.google.com/machine-learning/glossary.md.txt#regression_model) in that some labels (for example, half
of the labels in binary treatments) are always missing in uplift modeling.
For example, a patient can either receive or not receive a treatment;
therefore, we can only observe whether the patient is going to heal or
not heal in only one of these two situations (but never both).
The main advantage of an uplift model is that it can generate predictions
for the unobserved situation (the counterfactual) and use it to compute
the causal effect.


## upweighting

<br />

Applying a weight to the [**downsampled**](https://developers.google.com/machine-learning/glossary.md.txt#downsampling) class equal
to the factor by which you downsampled.


## user matrix

<br />

In [**recommendation systems**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system), an
[**embedding vector**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_vector) generated by
[**matrix factorization**](https://developers.google.com/machine-learning/glossary.md.txt#matrix_factorization)
that holds latent signals about user preferences.
Each row of the user matrix holds information about the relative
strength of various latent signals for a single user.
For example, consider a movie recommendation system. In this system,
the latent signals in the user matrix might represent each user's interest
in particular genres, or might be harder-to-interpret signals that involve
complex interactions across multiple factors.

The user matrix has a column for each latent feature and a row for each user.
That is, the user matrix has the same number of rows as the target
matrix that is being factorized. For example, given a movie
recommendation system for 1,000,000 users, the
user matrix will have 1,000,000 rows.


## V

<br />


## validation

#fundamentals

<br />

The initial evaluation of a model's quality.
Validation checks the quality of a model's predictions against the
[**validation set**](https://developers.google.com/machine-learning/glossary.md.txt#validation_set).

Because the validation set differs from the [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set),
validation helps guard against [**overfitting**](https://developers.google.com/machine-learning/glossary.md.txt#overfitting).

You might think of evaluating the model against the validation set as the
first round of testing and evaluating the model against the
[**test set**](https://developers.google.com/machine-learning/glossary.md.txt#test_set) as the second round of testing.


## validation loss

#fundamentals #Metric

<br />

A [**metric**](https://developers.google.com/machine-learning/glossary.md.txt#metric) representing a model's [**loss**](https://developers.google.com/machine-learning/glossary.md.txt#loss) on
the [**validation set**](https://developers.google.com/machine-learning/glossary.md.txt#validation_set) during a particular
[**iteration**](https://developers.google.com/machine-learning/glossary.md.txt#iteration) of training.

See also [**generalization curve**](https://developers.google.com/machine-learning/glossary.md.txt#generalization_curve).


## validation set

#fundamentals

<br />

The subset of the [**dataset**](https://developers.google.com/machine-learning/glossary.md.txt#dataset) that performs initial
evaluation against a trained [**model**](https://developers.google.com/machine-learning/glossary.md.txt#model). Typically, you evaluate
the trained model against the [**validation set**](https://developers.google.com/machine-learning/glossary.md.txt#validation_set) several
times before evaluating the model against the [**test set**](https://developers.google.com/machine-learning/glossary.md.txt#test_set).

Traditionally, you divide the examples in the dataset into the following three
distinct subsets:

- a [**training set**](https://developers.google.com/machine-learning/glossary.md.txt#training_set)
- a validation set
- a [**test set**](https://developers.google.com/machine-learning/glossary.md.txt#test_set)

Ideally, each example in the dataset should belong to only one of the
preceding subsets. For example, a single example shouldn't belong to
both the training set and the validation set.

See [Datasets: Dividing the original dataset](https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets.md.txt)
in Machine Learning Crash Course for more information.


## value imputation

<br />

The process of replacing a missing value with an acceptable substitute.
When a value is missing, you can either discard the entire example or you
can use value imputation to salvage the example.

For example, consider a dataset containing a `temperature` feature that is
supposed to be recorded every hour. However, the temperature reading was
unavailable for a particular hour. Here is a section of the dataset:

| Timestamp | Temperature |
|---|---|
| 1680561000 | 10 |
| 1680564600 | 12 |
| 1680568200 | missing |
| 1680571800 | 20 |
| 1680575400 | 21 |
| 1680579000 | 21 |

A system could either delete the missing example or impute the missing
temperature as 12, 16, 18, or 20, depending on the imputation algorithm.


## vanishing gradient problem

<br />

The tendency for the gradients of early [**hidden layers**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer)
of some [**deep neural networks**](https://developers.google.com/machine-learning/glossary.md.txt#deep_neural_network) to become
surprisingly flat (low). Increasingly lower gradients result in increasingly
smaller changes to the weights on nodes in a deep neural network, leading to
little or no learning. Models suffering from the vanishing gradient problem
become difficult or impossible to train.
[**Long Short-Term Memory**](https://developers.google.com/machine-learning/glossary.md.txt#Long_Short-Term_Memory) cells address this issue.

Compare to [**exploding gradient problem**](https://developers.google.com/machine-learning/glossary.md.txt#exploding_gradient_problem).


## variable importances

#df #Metric

<br />

A set of scores that indicates the relative importance of each
[**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) to the model.

For example, consider a [**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree) that
estimates house prices. Suppose this decision tree uses three
features: size, age, and style. If a set of variable importances
for the three features are calculated to be
{size=5.8, age=2.5, style=4.7}, then size is more important to the
decision tree than age or style.

Different variable importance metrics exist, which can inform
ML experts about different aspects of models.


## variational autoencoder (VAE)

<br />

A type of [**autoencoder**](https://developers.google.com/machine-learning/glossary.md.txt#autoencoder) that leverages the discrepancy
between inputs and outputs to generate modified versions of the inputs.
Variational autoencoders are useful for [**generative AI**](https://developers.google.com/machine-learning/glossary.md.txt#generative-AI).

VAEs are based on variational inference: a technique for estimating the
parameters of a probability model.


## vector

<br />

Very overloaded term whose meaning varies across different mathematical
and scientific fields. Within machine learning, a vector has two properties:

- Data type: Vectors in machine learning usually hold floating-point numbers.
- Number of elements: This is the vector's length or its *dimension*.

For example, consider a [**feature vector**](https://developers.google.com/machine-learning/glossary.md.txt#feature_vector) that holds eight
floating-point numbers. This feature vector has a length or dimension of eight.
Note that machine learning vectors often have a huge number of dimensions.

You can represent many different kinds of information as a vector. For example:

- Any position on the surface of Earth can be represented as a 2-dimensional vector, where one dimension is the latitude and the other is the longitude.
- The current prices of each of 500 stocks can be represented as a 500-dimensional vector.
- A probability distribution over a finite number of classes can be represented as a vector. For example, a [**multiclass classification**](https://developers.google.com/machine-learning/glossary.md.txt#multi-class) system that predicts one of three output colors (red, green, or yellow) could output the vector `(0.3, 0.2, 0.5)` to mean `P[red]=0.3, P[green]=0.2, P[yellow]=0.5`.

Vectors can be concatenated; therefore, a variety of different media can be
represented as a single vector. Some models operate directly on the
concatenation of many [**one-hot encodings**](https://developers.google.com/machine-learning/glossary.md.txt#one-hot_encoding).

Specialized processors such as [**TPUs**](https://developers.google.com/machine-learning/glossary.md.txt#TPU) are optimized to perform
mathematical operations on vectors.

A vector is a [**tensor**](https://developers.google.com/machine-learning/glossary.md.txt#tensor) of [**rank**](https://developers.google.com/machine-learning/glossary.md.txt#rank_Tensor) 1.


## Vertex

#GoogleCloud #generativeAI Google Cloud's platform for AI and machine learning. Vertex provides tools and infrastructure for building, deploying, and managing AI applications, including access to [**Gemini**](https://developers.google.com/machine-learning/glossary.md.txt#Gemini) models.

<br />


## vibe coding

#generativeAI

<br />

Prompting a generative AI model to create software. That is, your prompts
describe the software's purpose and features, which a generative AI model
translates into source code. The generated code doesn't always match your
intentions, so vibe coding usually requires iteration.

[Andrej Karpathy](https://wikipedia.org/wiki/Andrej_Karpathy) coined the term
vibe coding in this [X post](https://x.com/karpathy/status/1886192184808149383).
In the X post, Karpathy describes it as "a new kind of coding...where you fully
give in to the vibes..." So, the term originally implied an intentionally loose
approach to creating software in which you might not even examine the generated
code. However, the term has rapidly evolved in many circles to now mean *any*
form of AI-generated coding.

For a more detailed description of vibe coding, see

[What is vibe coding?](https://cloud.google.com/discover/what-is-vibe-coding).


In addition, compare and contrast vibe coding with:

- [**specificational coding**](https://developers.google.com/machine-learning/glossary.md.txt#specificational-coding)
- [**conversational coding**](https://developers.google.com/machine-learning/glossary.md.txt#conversational-coding)


## W

<br />


## Wasserstein loss

#Metric

<br />

One of the loss functions commonly used in
[**generative adversarial networks**](https://developers.google.com/machine-learning/glossary.md.txt#generative_adversarial_network),
based on the [**earth mover's distance**](https://developers.google.com/machine-learning/glossary.md.txt#earth-movers-distance) between
the distribution of generated data and real data.


## weight

#fundamentals

<br />

A value that a model multiplies by another value.
[**Training**](https://developers.google.com/machine-learning/glossary.md.txt#training) is the process of determining a model's ideal weights;
[**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference) is the process of using those learned weights to
make predictions.

#### Click the icon to see an example of weights in a linear model.


Imagine a [**linear model**](https://developers.google.com/machine-learning/glossary.md.txt#linear_model) with two features.
Suppose that training determines the following weights (and
[bias](https://developers.google.com/machine-learning/glossary.md.txt#bias)):

- The bias, b, has a value of 2.2
- The weight, w~1~ associated with one feature is 1.5.
- The weight, w~2~ associated with the other feature is 0.4.

Now imagine an [example](https://developers.google.com/machine-learning/glossary.md.txt#example) with the following feature
values:

- The value of one feature, x~1~, is 6.
- The value of the other feature, x~2~, is 10.

This linear model uses the following formula to generate a prediction,
y':
$$y' = b + w_1x_1 + w_2x_2$$

Therefore, the prediction is:
$$y' = 2.2 + (1.5)(6) + (0.4)(10) = 15.2$$

If a weight is 0, then the corresponding feature doesn't contribute to
the model. For example, if w~1~ is 0, then the value of x~1~
is irrelevant.

*** ** * ** ***

See [Linear regression](https://developers.google.com/machine-learning/crash-course/linear-regression.md.txt)
in Machine Learning Crash Course for more information.


## Weighted Alternating Least Squares (WALS)

<br />

An algorithm for minimizing the objective function during
[**matrix factorization**](https://developers.google.com/machine-learning/glossary.md.txt#matrix_factorization) in
[**recommendation systems**](https://developers.google.com/machine-learning/glossary.md.txt#recommendation_system), which allows a
downweighting of the missing examples. WALS minimizes the weighted
squared error between the original matrix and the reconstruction by
alternating between fixing the row factorization and column factorization.
Each of these optimizations can be solved by least squares
[**convex optimization**](https://developers.google.com/machine-learning/glossary.md.txt#convex_optimization). For details, see the
[Recommendation Systems course](https://developers.google.com/machine-learning/recommendation/collaborative/matrix.md.txt).


## weighted sum

#fundamentals

<br />

The sum of all the relevant input values multiplied by their corresponding
weights. For example, suppose the relevant inputs consist of the following:

|---|---|
| input value | input weight |
| 2 | -1.3 |
| -1 | 0.6 |
| 3 | 0.4 |

The weighted sum is therefore:

```
weighted sum = (2)(-1.3) + (-1)(0.6) + (3)(0.4) = -2.0
```

A weighted sum is the input argument to an
[**activation function**](https://developers.google.com/machine-learning/glossary.md.txt#activation_function).


## WiC

#Metric

<br />

Abbreviation for [**Words in Context**](https://developers.google.com/machine-learning/glossary.md.txt#Words-in-Context).


## wide model

<br />

A linear model that typically has many
[**sparse input features**](https://developers.google.com/machine-learning/glossary.md.txt#sparse_features). We refer to it as "wide" since
such a model is a special type of [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network) with a
large number of inputs that connect directly to the output node. Wide models
are often easier to debug and inspect than [**deep models**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model).
Although wide models
cannot express nonlinearities through [**hidden layers**](https://developers.google.com/machine-learning/glossary.md.txt#hidden_layer),
wide models can use transformations such as
[**feature crossing**](https://developers.google.com/machine-learning/glossary.md.txt#feature_cross) and
[**bucketization**](https://developers.google.com/machine-learning/glossary.md.txt#bucketing) to model nonlinearities in different ways.

Contrast with [**deep model**](https://developers.google.com/machine-learning/glossary.md.txt#deep_model).


## width

<br />

The number of [**neurons**](https://developers.google.com/machine-learning/glossary.md.txt#neuron) in a particular [**layer**](https://developers.google.com/machine-learning/glossary.md.txt#layer)
of a [**neural network**](https://developers.google.com/machine-learning/glossary.md.txt#neural_network).


## WikiLingua (wiki_lingua)

#Metric

<br />

A dataset for evaluating an LLM's ability to summarize short articles.
[WikiHow](https://www.wikihow.com), an encyclopedia of articles explaining
how to do various tasks, is the human-authored source for both the articles
and the summaries. Each entry in the dataset consists of:

- An article, which is created by appending each step of the prose (paragraph) version of the numbered list, minus the opening sentence of each step.
- A summary of that article, consisting of the opening sentence of each step in the numbered list.

For details, see
[WikiLingua: A New Benchmark Dataset for Cross-Lingual Abstractive Summarization](https://aclanthology.org/2020.findings-emnlp.360/).


## Winograd Schema Challenge (WSC)

#Metric

<br />

A format (or dataset conforming to that format) for evaluating an LLM's ability
to determine the noun phrase that a
[pronoun](https://developers.google.com/tech-writing/one/just-enough-grammar.md.txt#pronouns)
refers to.

Each entry in a Winograd Schema Challenge consists of:

- A short passage, which contains a target pronoun
- A target pronoun
- Candidate noun phrases, followed by the correct answer (a Boolean). If the target pronoun refers to this candidate, the answer is True. If the target pronoun does not refer to this candidate, the answer is False.

For example:

- **Passage**: Mark told Pete many lies about himself, which Pete included in his book. He should have been more truthful.
- **Target pronoun**: He
- **Candidate noun phrases** :
  - Mark: True, because the target pronoun refers to Mark
  - Pete: False, because the target pronoun doesn't refer to Peter

The Winograd Schema Challenge is a component of the
[**SuperGLUE**](https://developers.google.com/machine-learning/glossary.md.txt#SuperGLUE) ensemble.


## wisdom of the crowd

#df

<br />

The idea that averaging the opinions or estimates of a large group
of people ("the crowd") often produces surprisingly good results.
For example, consider a game in which people guess the number of
jelly beans packed into a large jar. Although most individual
guesses will be inaccurate, the average of all the guesses has been
empirically shown to be surprisingly close to the actual number of
jelly beans in the jar.

[**Ensembles**](https://developers.google.com/machine-learning/glossary.md.txt#ensemble) are a software analog of wisdom of the crowd.
Even if individual models make wildly inaccurate predictions,
averaging the predictions of many models often generates surprisingly
good predictions. For example, although an individual
[**decision tree**](https://developers.google.com/machine-learning/glossary.md.txt#decision-tree) might make poor predictions, a
[**decision forest**](https://developers.google.com/machine-learning/glossary.md.txt#decision-forest) often makes very good predictions.


## WMT

<br />

Strangely, an abbreviation for *Conference on Machine Translation* .
(The abbreviation is *W* MT because the original name was *Workshop*
on Machine Translation.) The conference focuses on developments in
[**machine translation**](https://developers.google.com/machine-learning/glossary.md.txt#machine-translation) systems.


## word embedding

<br />

[**Representing**](https://developers.google.com/machine-learning/glossary.md.txt#representation) each word in a word set within an
[**embedding vector**](https://developers.google.com/machine-learning/glossary.md.txt#embedding_vector); that is, representing each word as
a vector of floating-point values between 0.0 and 1.0. Words with similar
meanings have more-similar representations than words with different meanings.
For example, *carrots* , *celery* , and *cucumbers* would all have relatively
similar representations, which would be very different from the representations
of *airplane* , *sunglasses* , and *toothpaste*.


## Words in Context (WiC)

#Metric

<br />

A dataset for evaluating how well an LLM uses context to understand words that
have multiple meanings. Each entry in the dataset contains:

- Two sentences, each containing the target word
- The target word
- The correct answer (a Boolean), where:
  - True means the target word has the same meaning in the two sentences
  - False means the target word has a different meaning in the two sentences

For example:

- **Two sentences:**
  - There's a lot of trash on the bed of the river.
  - I keep a glass of water next to my bed when I sleep.
- **The target word:** bed
- **Correct answer**: False, because the target word has a different meaning in the two sentences.

For details, see
[WiC: the Word-in-Context Dataset for Evaluating Context-Sensitive Meaning Representations](https://arxiv.org/abs/1808.09121).

Words in Context is a component of the [**SuperGLUE**](https://developers.google.com/machine-learning/glossary.md.txt#SuperGLUE) ensemble.


## WSC

#Metric

<br />

Abbreviation for [**Winograd Schema Challenge**](https://developers.google.com/machine-learning/glossary.md.txt#Winograd-Schema-Challenge).


## X

<br />


## XLA (Accelerated Linear Algebra)

<br />

An open-source machine learning compiler for GPUs, CPUs, and ML accelerators.

The XLA compiler takes models from popular ML frameworks such as
[PyTorch](https://pytorch.org),
[**TensorFlow**](https://developers.google.com/machine-learning/glossary.md.txt#TensorFlow), and [**JAX**](https://developers.google.com/machine-learning/glossary.md.txt#JAX), and optimizes them
for high-performance execution across different hardware platforms including
GPUs, CPUs, and ML [**accelerators**](https://developers.google.com/machine-learning/glossary.md.txt#accelerator-chip).


## XL-Sum (xlsum)

#Metric

<br />

A dataset for evaluating an LLM's proficiency in summarizing text.
XL-Sum provides entries in many languages. Each entry in the dataset contains:

- An article, taken from the British Broadcasting Company (BBC).
- A summary of the article, written by the article's author. Note that that summary can contain words or phrases not present in the article.

For details, see
[XL-Sum: Large-Scale Multilingual Abstractive Summarization for 44 Languages](https://arxiv.org/abs/2106.13822).


## xsum

<br />

Abbreviation for [**Extreme Summarization**](https://developers.google.com/machine-learning/glossary.md.txt#Extreme-Summarization).


## Z

<br />


## zero-shot learning

<br />

A type of machine learning [**training**](https://developers.google.com/machine-learning/glossary.md.txt#training) where the
[**model**](https://developers.google.com/machine-learning/glossary.md.txt#model) infers a [**prediction**](https://developers.google.com/machine-learning/glossary.md.txt#prediction) for a task
that it was not specifically already trained on. In other words, the model
is given zero task-specific training [**examples**](https://developers.google.com/machine-learning/glossary.md.txt#example) but asked
to do [**inference**](https://developers.google.com/machine-learning/glossary.md.txt#inference) for that task.


## zero-shot prompting

#generativeAI

<br />

A [**prompt**](https://developers.google.com/machine-learning/glossary.md.txt#prompt) that does *not* provide an example of how you want
the [**large language model**](https://developers.google.com/machine-learning/glossary.md.txt#large-language-model) to respond. For example:

| Parts of one prompt | Notes |
|---|---|
| What is the official currency of the specified country? | The question you want the LLM to answer. |
| India: | The actual query. |

The large language model might respond with any of the following:

- Rupee
- INR
- ₹
- Indian rupee
- The rupee
- The Indian rupee

All of the answers are correct, though you might prefer a particular format.

Compare and contrast **zero-shot prompting** with the following terms:

- [**one-shot prompting**](https://developers.google.com/machine-learning/glossary.md.txt#one-shot-prompting)
- [**few-shot prompting**](https://developers.google.com/machine-learning/glossary.md.txt#few-shot-prompting)


## Z-score normalization

#fundamentals

<br />

A [**scaling**](https://developers.google.com/machine-learning/glossary.md.txt#scaling) technique that replaces a raw
[**feature**](https://developers.google.com/machine-learning/glossary.md.txt#feature) value with a floating-point value representing
the number of standard deviations from that feature's mean.
For example, consider a feature whose mean is 800 and whose standard
deviation is 100. The following table shows how Z-score normalization
would map the raw value to its Z-score:

| Raw value | Z-score |
|---|---|
| 800 | 0 |
| 950 | +1.5 |
| 575 | -2.25 |

The machine learning model then trains on the Z-scores
for that feature instead of on the raw values.

See [Numerical data: Normalization](https://developers.google.com/machine-learning/crash-course/numerical-data/normalization.md.txt)
in Machine Learning Crash Course for more information.